package org.sadaqa.jariya.amawi;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import androidx.core.app.NotificationCompat;
import androidx.core.app.ServiceCompat;
import java.io.File;
import java.util.Locale;
public class DhikrService extends Service implements TextToSpeech.OnInitListener {
  private TextToSpeech tts;
  private boolean ready = false, pending = false, langOk = true;
  private volatile boolean fileReady = false;
  private volatile String curId = "";
  private int count = 0, fails = 0, synCount = 0;
  private MediaPlayer mp;
  private File wav;
  private final Handler h = new Handler(Looper.getMainLooper());
  private PowerManager.WakeLock wl;
  private String text = "";
  private String voice = "";
  private long ms = 60000;
  private final Runnable tick = new Runnable() {
    public void run() { speakNow(); h.postDelayed(this, ms); }
  };
  @Override public IBinder onBind(Intent i) { return null; }
  private Notification note(String content) {
    PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
    Intent s = new Intent(this, DhikrService.class); s.setAction("STOP");
    PendingIntent stopPi = PendingIntent.getService(this, 1, s, PendingIntent.FLAG_IMMUTABLE);
    return new NotificationCompat.Builder(this, "dhikr")
      .setContentTitle("الأذكار الناطقة تعمل")
      .setContentText(content)
      .setSmallIcon(android.R.drawable.ic_lock_silent_mode_off)
      .setContentIntent(open)
      .addAction(0, "إيقاف", stopPi)
      .setOngoing(true).build();
  }
  private void notifyText(String c) {
    ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).notify(7, note(c));
  }
  @Override public int onStartCommand(Intent i, int f, int id) {
    if (i != null && "STOP".equals(i.getAction())) { stopSelf(); return START_NOT_STICKY; }
    if (i != null) {
      String t = i.getStringExtra("text"); if (t != null) text = t;
      String v = i.getStringExtra("voice"); voice = v == null ? "" : v;
      ms = i.getLongExtra("ms", 60000);
    }
    NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
    if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(new NotificationChannel("dhikr", "الأذكار الناطقة", NotificationManager.IMPORTANCE_LOW));
    ServiceCompat.startForeground(this, 7, note(text), ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
    if (wl == null) {
      PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
      wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "sadaqa:dhikr");
      wl.acquire();
    }
    h.removeCallbacks(tick);
    if (tts == null) { tts = new TextToSpeech(this, this); }
    else if (ready) { applyVoice(); synth(); h.postDelayed(tick, ms); }
    return START_REDELIVER_INTENT;
  }
  @Override public void onInit(int status) {
    ready = status == TextToSpeech.SUCCESS;
    if (!ready) { notifyText("تعذر تشغيل محرك النطق في الجهاز"); return; }
    tts.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
      @Override public void onStart(String id) { }
      @Override public void onDone(String id) {
        if (id != null && id.equals(curId) && wav != null && wav.length() > 1000) fileReady = true;
      }
      @Override public void onError(String id) { }
    });
    applyVoice();
    synth();
    if (pending) { pending = false; speakNow(); }
    h.removeCallbacks(tick);
    h.postDelayed(tick, ms);
  }
  private void applyVoice() {
    int r = tts.setLanguage(new Locale("ar"));
    langOk = r >= TextToSpeech.LANG_AVAILABLE;
    tts.setPitch(0.85f);
    tts.setSpeechRate(0.85f);
    if (!voice.isEmpty()) {
      try { for (Voice v : tts.getVoices()) { if (v.getName().equals(voice)) { tts.setVoice(v); break; } } } catch (Exception e) { }
    }
  }
  private void synth() {
    fileReady = false;
    try {
      if (wav == null) wav = new File(getCacheDir(), "dhikr.wav");
      if (wav.exists()) wav.delete();
      synCount++;
      curId = "syn" + synCount;
      tts.synthesizeToFile(text, new Bundle(), wav, curId);
    } catch (Exception e) { }
  }
  private boolean playFile() {
    try {
      if (mp != null) { try { mp.release(); } catch (Exception e) { } mp = null; }
      MediaPlayer m = new MediaPlayer();
      m.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
      m.setDataSource(wav.getAbsolutePath());
      m.setOnCompletionListener(x -> { try { x.release(); } catch (Exception e) { } if (mp == x) mp = null; });
      m.prepare();
      m.start();
      mp = m;
      return true;
    } catch (Exception e) { return false; }
  }
  private void speakNow() {
    boolean viaFile = fileReady && wav != null && playFile();
    if (!viaFile) {
      if (!ready) return;
      int r = tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "d");
      if (r != TextToSpeech.SUCCESS) {
        fails++;
        if (fails > 3) { notifyText("تعذر النطق، افتح التطبيق وأعد التشغيل"); return; }
        ready = false; pending = true;
        try { tts.shutdown(); } catch (Exception e) { }
        tts = new TextToSpeech(this, this);
        return;
      }
    }
    fails = 0; count++;
    notifyText(langOk ? "نُطق " + count + " مرة" + (viaFile ? "" : " (احتياطي)") : "لا يوجد صوت عربي مثبت على الجهاز");
  }
  @Override public void onDestroy() {
    h.removeCallbacks(tick);
    if (mp != null) { try { mp.release(); } catch (Exception e) { } }
    if (tts != null) { tts.stop(); tts.shutdown(); }
    if (wl != null && wl.isHeld()) wl.release();
    super.onDestroy();
  }
  }
