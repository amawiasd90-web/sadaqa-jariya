package org.sadaqa.jariya.amawi;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.Bundle;
import android.os.IBinder;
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
  private boolean ready = false, pending = false, langOk = true, chan = false;
  private volatile boolean fileReady = false;
  private volatile String curId = "";
  private int count = 0, fails = 0, synCount = 0;
  private MediaPlayer mp;
  private File wav;
  private PowerManager.WakeLock wl;
  private String text = "", voice = "", audio = "", lastNote = "";
  private long ms = 60000;
  @Override public IBinder onBind(Intent i) { return null; }
  @Override public void onCreate() {
    super.onCreate();
    SharedPreferences sp = getSharedPreferences("dhikr", 0);
    text = sp.getString("text", "");
    voice = sp.getString("voice", "");
    audio = sp.getString("audio", "");
    ms = sp.getLong("ms", 60000);
    lastNote = text;
  }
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
    lastNote = c;
    ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).notify(7, note(c));
  }
  private PendingIntent tickPi() {
    Intent t = new Intent(this, DhikrService.class); t.setAction("TICK");
    int fl = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;
    return Build.VERSION.SDK_INT >= 26 ? PendingIntent.getForegroundService(this, 2, t, fl) : PendingIntent.getService(this, 2, t, fl);
  }
  private void scheduleNext() {
    AlarmManager am = (AlarmManager) getSystemService(ALARM_SERVICE);
    PendingIntent show = PendingIntent.getActivity(this, 3, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
    am.setAlarmClock(new AlarmManager.AlarmClockInfo(System.currentTimeMillis() + ms, show), tickPi());
  }
  private void cancelAlarm() {
    ((AlarmManager) getSystemService(ALARM_SERVICE)).cancel(tickPi());
  }
  private void hold() {
    if (wl == null) {
      PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
      wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "sadaqa:dhikr");
      wl.setReferenceCounted(false);
    }
    wl.acquire(30000);
  }
  @Override public int onStartCommand(Intent i, int f, int id) {
    String act = i == null ? null : i.getAction();
    if ("STOP".equals(act)) { cancelAlarm(); stopSelf(); return START_NOT_STICKY; }
    boolean isTick = "TICK".equals(act);
    if (!isTick && i != null) {
      String t = i.getStringExtra("text"); if (t != null) text = t;
      String v = i.getStringExtra("voice"); if (v == null) v = "";
      if (v.startsWith("AUDIO|")) { audio = v.substring(6); voice = ""; } else { audio = ""; voice = v; }
      ms = i.getLongExtra("ms", 60000);
      getSharedPreferences("dhikr", 0).edit().putString("text", text).putString("voice", voice).putString("audio", audio).putLong("ms", ms).apply();
      lastNote = text;
      count = 0;
    }
    if (Build.VERSION.SDK_INT >= 26 && !chan) {
      ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).createNotificationChannel(new NotificationChannel("dhikr", "الأذكار الناطقة", NotificationManager.IMPORTANCE_LOW));
      chan = true;
    }
    ServiceCompat.startForeground(this, 7, note(lastNote), ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
    if (tts == null) { tts = new TextToSpeech(this, this); }
    else if (ready && !isTick) { applyVoice(); synth(); }
    if (isTick) speakNow();
    scheduleNext();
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
    if (!audio.isEmpty()) return;
    try {
      if (wav == null) wav = new File(getCacheDir(), "dhikr.wav");
      if (wav.exists()) wav.delete();
      synCount++;
      curId = "syn" + synCount;
      tts.synthesizeToFile(text, new Bundle(), wav, curId);
    } catch (Exception e) { }
  }
  private boolean playPath(String path) {
    try {
      if (mp != null) { try { mp.release(); } catch (Exception e) { } mp = null; }
      MediaPlayer m = new MediaPlayer();
      m.setWakeMode(this, PowerManager.PARTIAL_WAKE_LOCK);
      m.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
      m.setDataSource(path);
      m.setOnCompletionListener(x -> { try { x.release(); } catch (Exception e) { } if (mp == x) mp = null; });
      m.prepare();
      m.start();
      mp = m;
      return true;
    } catch (Exception e) { return false; }
  }
  private void speakNow() {
    hold();
    boolean viaAudio = false;
    if (!audio.isEmpty()) {
      File af = new File(audio);
      if (af.exists() && af.length() > 1000) {
        try { if (mp != null && mp.isPlaying()) return; } catch (Exception e) { }
        viaAudio = playPath(audio);
      }
    }
    boolean viaFile = false;
    if (!viaAudio) {
      viaFile = fileReady && wav != null && playPath(wav.getAbsolutePath());
      if (!viaFile) {
        if (!ready) { pending = true; return; }
        int r = tts.speak(text, TextToSpeech.QUEUE_ADD, null, "d");
        if (r != TextToSpeech.SUCCESS) {
          fails++;
          if (fails > 3) { notifyText("تعذر النطق، افتح التطبيق وأعد التشغيل"); return; }
          ready = false; pending = true;
          try { tts.shutdown(); } catch (Exception e) { }
          tts = new TextToSpeech(this, this);
          return;
        }
      }
    }
    fails = 0; count++;
    if (viaAudio) notifyText("شُغّل التسجيل " + count + " مرة");
    else notifyText(langOk ? "نُطق " + count + " مرة" + (viaFile ? "" : " (احتياطي)") : "لا يوجد صوت عربي مثبت على الجهاز");
  }
  @Override public void onDestroy() {
    cancelAlarm();
    if (mp != null) { try { mp.release(); } catch (Exception e) { } }
    if (tts != null) { tts.stop(); tts.shutdown(); }
    if (wl != null && wl.isHeld()) wl.release();
    super.onDestroy();
  }
}
