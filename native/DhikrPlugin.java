package org.sadaqa.jariya.amawi;
import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.PermissionState;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Locale;
@CapacitorPlugin(name = "Dhikr", permissions = { @Permission(alias = "mic", strings = { Manifest.permission.RECORD_AUDIO }) })
public class DhikrPlugin extends Plugin {
  private TextToSpeech tts;
  private boolean ready = false;
  private android.media.MediaRecorder rec;
  private File recFile;
  @Override public void load() {
    tts = new TextToSpeech(getContext(), s -> { ready = (s == TextToSpeech.SUCCESS); });
  }
  @PluginMethod public void start(PluginCall c) {
    if (Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(getContext(), Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
      ActivityCompat.requestPermissions(getActivity(), new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
    }
    try {
      android.content.SharedPreferences sp = getContext().getSharedPreferences("sadaqa", 0);
      android.os.PowerManager pm = (android.os.PowerManager) getContext().getSystemService(android.content.Context.POWER_SERVICE);
      if (!sp.getBoolean("batAsked", false) && Build.VERSION.SDK_INT >= 23 && !pm.isIgnoringBatteryOptimizations(getContext().getPackageName())) {
        sp.edit().putBoolean("batAsked", true).apply();
        Intent b = new Intent(android.provider.Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
        b.setData(android.net.Uri.parse("package:" + getContext().getPackageName()));
        getActivity().startActivity(b);
      }
    } catch (Exception e) { }
    Intent i = new Intent(getContext(), DhikrService.class);
    i.putExtra("text", c.getString("text", ""));
    i.putExtra("voice", c.getString("voice", ""));
    i.putExtra("ms", c.getInt("seconds", 60) * 1000L);
    ContextCompat.startForegroundService(getContext(), i);
    c.resolve();
  }
  @PluginMethod public void stop(PluginCall c) {
    getContext().stopService(new Intent(getContext(), DhikrService.class));
    c.resolve();
  }
  @PluginMethod public void getVoices(PluginCall c) {
    JSArray arr = new JSArray();
    try {
      if (ready) for (Voice v : tts.getVoices()) {
        if (v.getLocale().getLanguage().equals("ar")) {
          JSObject o = new JSObject();
          o.put("name", v.getName());
          arr.put(o);
        }
      }
    } catch (Exception e) { }
    JSObject r = new JSObject();
    r.put("voices", arr);
    c.resolve(r);
  }
  @PluginMethod public void speak(PluginCall c) {
    if (ready) {
      tts.setLanguage(new Locale("ar"));
      tts.setPitch(0.85f);
      tts.setSpeechRate(0.85f);
      String vn = c.getString("voice", "");
      try { if (!vn.isEmpty()) for (Voice v : tts.getVoices()) { if (v.getName().equals(vn)) tts.setVoice(v); } } catch (Exception e) { }
      tts.speak(c.getString("text", ""), TextToSpeech.QUEUE_FLUSH, null, "t");
    }
    c.resolve();
  }
  @PluginMethod public void download(PluginCall c) {
    final String u = c.getString("url", "");
    final String p = c.getString("path", "");
    if (u.isEmpty() || p.isEmpty() || p.contains("..")) { c.reject("bad args"); return; }
    new Thread(() -> {
      HttpURLConnection con = null;
      try {
        File f = new File(getContext().getFilesDir(), p);
        f.getParentFile().mkdirs();
        File tmp = new File(f.getPath() + ".part");
        con = (HttpURLConnection) new URL(u).openConnection();
        con.setInstanceFollowRedirects(true);
        con.setConnectTimeout(20000);
        con.setReadTimeout(30000);
        con.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36");
        con.setRequestProperty("Referer", u.substring(0, u.indexOf('/', 8) + 1));
        con.setRequestProperty("Accept", "*/*");
        int code = con.getResponseCode();
        if (code != 200) throw new Exception("HTTP " + code);
        InputStream in = con.getInputStream();
        FileOutputStream out = new FileOutputStream(tmp);
        byte[] buf = new byte[65536];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        out.close();
        in.close();
        if (tmp.length() < 1000) throw new Exception("empty file");
        if (f.exists()) f.delete();
        if (!tmp.renameTo(f)) throw new Exception("rename failed");
        JSObject r = new JSObject();
        r.put("path", f.getAbsolutePath());
        c.resolve(r);
      } catch (Exception e) {
        c.reject(e.getMessage() == null ? e.toString() : e.getMessage());
      } finally {
        if (con != null) con.disconnect();
      }
    }).start();
  }
  @PluginMethod public void local(PluginCall c) {
    File f = new File(getContext().getFilesDir(), c.getString("path", ""));
    JSObject r = new JSObject();
    r.put("exists", f.exists() && f.length() > 1000);
    r.put("path", f.getAbsolutePath());
    c.resolve(r);
  }
  @PluginMethod public void immersive(PluginCall c) {
    final boolean on = Boolean.TRUE.equals(c.getBoolean("on", false));
    getActivity().runOnUiThread(() -> {
      try {
        android.view.Window w = getActivity().getWindow();
        androidx.core.view.WindowInsetsControllerCompat ic = androidx.core.view.WindowCompat.getInsetsController(w, w.getDecorView());
        if (on) {
          ic.setSystemBarsBehavior(androidx.core.view.WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
          ic.hide(androidx.core.view.WindowInsetsCompat.Type.systemBars());
        } else {
          ic.show(androidx.core.view.WindowInsetsCompat.Type.systemBars());
        }
      } catch (Exception e) { }
    });
    c.resolve();
  }
  @PluginMethod public void recStart(PluginCall c) {
    if (getPermissionState("mic") != PermissionState.GRANTED) { requestPermissionForAlias("mic", c, "micCb"); return; }
    doRecStart(c);
  }
  @PermissionCallback private void micCb(PluginCall c) {
    if (getPermissionState("mic") == PermissionState.GRANTED) doRecStart(c); else c.reject("no_permission");
  }
  private void doRecStart(PluginCall c) {
    String p = c.getString("path", "");
    if (p.isEmpty() || p.contains("..")) { c.reject("bad path"); return; }
    try {
      killRec();
      File f = new File(getContext().getFilesDir(), p);
      f.getParentFile().mkdirs();
      android.media.MediaRecorder r = Build.VERSION.SDK_INT >= 31 ? new android.media.MediaRecorder(getContext()) : new android.media.MediaRecorder();
      r.setAudioSource(android.media.MediaRecorder.AudioSource.MIC);
      r.setOutputFormat(android.media.MediaRecorder.OutputFormat.MPEG_4);
      r.setAudioEncoder(android.media.MediaRecorder.AudioEncoder.AAC);
      r.setAudioEncodingBitRate(96000);
      r.setAudioSamplingRate(44100);
      r.setOutputFile(f.getAbsolutePath());
      r.prepare();
      r.start();
      rec = r;
      recFile = f;
      c.resolve();
    } catch (Exception e) {
      killRec();
      c.reject(e.getMessage() == null ? e.toString() : e.getMessage());
    }
  }
  private void killRec() {
    if (rec != null) {
      try { rec.stop(); } catch (Exception e) { }
      try { rec.release(); } catch (Exception e) { }
      rec = null;
    }
  }
  @PluginMethod public void recStop(PluginCall c) {
    boolean ok = true;
    if (rec != null) {
      try { rec.stop(); } catch (Exception e) { ok = false; }
      try { rec.release(); } catch (Exception e) { }
      rec = null;
    }
    boolean ex = ok && recFile != null && recFile.exists() && recFile.length() > 1000;
    if (!ex && recFile != null && recFile.exists()) recFile.delete();
    JSObject r = new JSObject();
    r.put("exists", ex);
    r.put("path", recFile == null ? "" : recFile.getAbsolutePath());
    c.resolve(r);
  }
  @PluginMethod public void deleteFile(PluginCall c) {
    String p = c.getString("path", "");
    if (p.isEmpty() || p.contains("..")) { c.reject("bad path"); return; }
    File f = new File(getContext().getFilesDir(), p);
    boolean ok = !f.exists() || f.delete();
    JSObject r = new JSObject();
    r.put("deleted", ok);
    c.resolve(r);
  }
  @PluginMethod public void copyAsset(PluginCall c) {
    String a = c.getString("asset", "");
    String p = c.getString("path", "");
    if (a.isEmpty() || p.isEmpty() || a.contains("..") || p.contains("..")) { c.reject("bad args"); return; }
    try {
      InputStream in = getContext().getAssets().open(a);
      File f = new File(getContext().getFilesDir(), p);
      f.getParentFile().mkdirs();
      FileOutputStream out = new FileOutputStream(f);
      byte[] buf = new byte[65536];
      int n;
      while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
      out.close();
      in.close();
      JSObject r = new JSObject();
      r.put("path", f.getAbsolutePath());
      c.resolve(r);
    } catch (Exception e) {
      c.reject("no_asset");
    }
  }
  @PluginMethod public void exportFile(PluginCall c) {
    String p = c.getString("path", "");
    String name = c.getString("name", "");
    String folder = c.getString("folder", "SadaqaVoice");
    if (p.isEmpty() || p.contains("..") || name.isEmpty() || name.contains("/") || folder.contains("..")) { c.reject("bad args"); return; }
    if (Build.VERSION.SDK_INT < 29) { c.reject("unsupported_android"); return; }
    try {
      File src = new File(getContext().getFilesDir(), p);
      if (!src.exists()) { c.reject("missing"); return; }
      android.content.ContentResolver cr = getContext().getContentResolver();
      android.content.ContentValues v = new android.content.ContentValues();
      v.put(android.provider.MediaStore.MediaColumns.DISPLAY_NAME, name);
      v.put(android.provider.MediaStore.MediaColumns.MIME_TYPE, "audio/mp4");
      v.put(android.provider.MediaStore.MediaColumns.RELATIVE_PATH, android.os.Environment.DIRECTORY_DOWNLOADS + "/" + folder);
      android.net.Uri u = cr.insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
      if (u == null) { c.reject("insert_failed"); return; }
      java.io.OutputStream os = cr.openOutputStream(u);
      InputStream is = new java.io.FileInputStream(src);
      byte[] buf = new byte[65536];
      int n;
      while ((n = is.read(buf)) > 0) os.write(buf, 0, n);
      os.close();
      is.close();
      c.resolve();
    } catch (Exception e) {
      c.reject(e.getMessage() == null ? e.toString() : e.getMessage());
    }
  }
  @Override protected void handleOnDestroy() {
    killRec();
    super.handleOnDestroy();
  }
}
