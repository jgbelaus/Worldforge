package com.worldforge.rpg;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.provider.Settings;
import android.widget.Button;
import android.widget.Toast;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONObject;

/** Native-only controls. No WebView message or URL can supply a shell command. */
public final class MobileLauncher {
    static final String PERMISSION="com.termux.permission.RUN_COMMAND";
    static final int REQUEST=712;
    static final String PREFS="wf_mobile_launcher";
    static final String EXPECTED="0.13.5";
    private final Activity activity;
    private final Button button;
    private final Runnable open, demo;
    private final Handler ui=new Handler(Looper.getMainLooper());
    private final ExecutorService io=Executors.newSingleThreadExecutor();
    private int generation=0;
    private boolean closed=false, waiting=false;
    private String pendingMode, activeToken;
    private long started;
    private static final long TIMEOUT=360000;
    MobileLauncher(Activity a,Button b,Runnable open,Runnable demo){activity=a;button=b;this.open=open;this.demo=demo;}
    void showMenu(){
        if(closed)return;
        String[] labels={"Jugar solo (IA local)","Alojar partida para dos (LAN privada)","Abrir servidor ya iniciado","Detener servidor e IA","Configuración inicial"};
        new AlertDialog.Builder(activity).setTitle("IA móvil · Termux").setItems(labels,(d,i)->{
            if(i==0)start("solo");
            else if(i==1)new AlertDialog.Builder(activity).setTitle("Alojar partida").setMessage("Activa tu punto de acceso Wi-Fi privado con contraseña y conecta el segundo móvil. No uses una red pública.").setNegativeButton("Cancelar",null).setPositiveButton("Iniciar",(x,y)->start("lan")).show();
            else if(i==2)attach();
            else if(i==3)new AlertDialog.Builder(activity).setTitle("Detener Worldforge").setMessage("Se desconectarán ambos jugadores. Las acciones ya confirmadas se conservan; una generación en curso se perderá.").setNegativeButton("Cancelar",null).setPositiveButton("Detener",(x,y)->stop()).show();
            else setup();
        }).setNegativeButton("Cerrar",null).show();
    }
    private void setup(){
        new AlertDialog.Builder(activity).setTitle("Configuración de Termux (una vez)").setMessage("Instala Termux oficial y prepara el código 0.13.5 en ~/worldforge según GUIA-IA-MOVIL.md. Conserva los modelos existentes. En ~/.termux/termux.properties habilita allow-external-apps=true; ejecuta termux-reload-settings. Concede a Worldforge el permiso Ejecutar comandos en Termux. Otorga ese permiso únicamente a aplicaciones de confianza.").setPositiveButton("Permisos",(d,w)->activity.startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:"+activity.getPackageName())))).setNegativeButton("Cerrar",null).show();
    }
    private boolean installed(){try{activity.getPackageManager().getPackageInfo("com.termux",0);return true;}catch(PackageManager.NameNotFoundException e){return false;}}
    private boolean authorized(String action){
        if(!installed()){error("No se encuentra Termux oficial (com.termux). Instálalo y prepara el modelo.");return false;}
        if(activity.checkSelfPermission(PERMISSION)!=PackageManager.PERMISSION_GRANTED){pendingMode=action;activity.requestPermissions(new String[]{PERMISSION},REQUEST);return false;}
        return true;
    }
    void permissionResult(int code,int[] results){
        if(code!=REQUEST||closed)return;
        String action=pendingMode;pendingMode=null;
        if(results.length>0&&results[0]==PackageManager.PERMISSION_GRANTED&&action!=null){if("stop".equals(action))stop();else start(action);}
        else setup();
    }
    private void label(String s){button.setText(s);}
    private void cancelWait(){generation++;waiting=false;activeToken=null;label("IA móvil");}
    private void error(String s){cancelWait();if(!closed&&!activity.isFinishing())new AlertDialog.Builder(activity).setTitle("IA móvil").setMessage(s).setPositiveButton("Aceptar",null).setNeutralButton("Configuración",(d,w)->setup()).show();}
    private void start(String mode){
        if(waiting){Toast.makeText(activity,"Ya hay una operación de arranque. Puedes abrir o detener desde este menú.",Toast.LENGTH_LONG).show();return;}
        if(!authorized(mode))return;
        int id=++generation;waiting=true;label("IA móvil · comprobando");
        probe(id,h->{
            if(h!=null){if(!valid(h)){error("Ya hay un servidor en el puerto 8080, pero su versión o motor no coincide con la APK. Detén la sesión anterior en Termux.");return;}
                if(!mode.equals(h.optString("hostMode"))){error("El servidor está en otro modo. Detén la sesión anterior y vuelve a iniciar.");return;}
                if(ready(h)){cancelWait();open.run();return;} }
            started=SystemClock.elapsedRealtime();
            try{activeToken=send("start",mode);label("IA móvil · cargando Qwen");pollStart(id,mode);}
            catch(Exception e){error("Termux rechazó el arranque. Comprueba permisos y allow-external-apps=true.");}
        });
    }
    private void attach(){
        int id=++generation;waiting=true;activeToken=null;label("IA móvil · comprobando");
        probe(id,h->{if(valid(h)&&ready(h)){cancelWait();open.run();}else error("No hay un servidor 0.13.5 con IA disponible todavía. Si está cargando, vuelve a consultar o inicia desde el menú.");});
    }
    private static boolean valid(JSONObject h){return h!=null&&h.optBoolean("ok")&&EXPECTED.equals(h.optString("version"))&&"openai-local".equals(h.optString("backend"))&&"worldforge-local".equals(h.optString("model"));}
    private static boolean ready(JSONObject h){return h.optBoolean("ollama")||h.optBoolean("busy");}
    private void pollStart(int id,String mode){
        if(closed||id!=generation)return;
        probe(id,h->{
            if(h!=null&&!valid(h)){error("Servidor incompatible en puerto 8080. Detén la versión anterior.");return;}
            if(valid(h)&&!mode.equals(h.optString("hostMode"))){error("Otro modo de servidor está activo. Detén antes de cambiar de modo.");return;}
            if(valid(h)&&ready(h)){cancelWait();open.run();if("lan".equals(mode))Toast.makeText(activity,"LAN: conecta el segundo móvil al hotspot y abre IP del anfitrión:8080/coop.html",Toast.LENGTH_LONG).show();return;}
            String result=result(activeToken);
            if(result!=null&&!"WF_ALREADY_STARTING".equals(result)){error("Termux terminó antes de iniciar el servidor. "+result+"\nConsulta ~/wf-launcher.log y ~/wf-llama.log.");return;}
            long elapsed=SystemClock.elapsedRealtime()-started;
            if(elapsed>=TIMEOUT){error("No se ha confirmado el arranque. Puede seguir cargando. Usa Abrir servidor ya iniciado o Detener. Revisa ~/wf-launcher.log.");return;}
            label("IA móvil · cargando "+(elapsed/1000)+" s");
            ui.postDelayed(()->pollStart(id,mode),1500);
        });
    }
    private void stop(){
        if(!authorized("stop"))return;
        int id=++generation;waiting=true;label("IA móvil · deteniendo");started=SystemClock.elapsedRealtime();
        try{activeToken=send("stop","solo");pollStop(id);}
        catch(Exception e){error("No se pudo enviar la orden de parada a Termux.");}
    }
    private void pollStop(int id){
        if(closed||id!=generation)return;
        String result=result(activeToken);
        if(result!=null&&!"OK".equals(result)){error(result+"\nSi arrancaste manualmente, detén aquella sesión con Ctrl+C.");return;}
        probe(id,h->{
            if("OK".equals(result)&&h==null){cancelWait();demo.run();Toast.makeText(activity,"Servidor administrado detenido",Toast.LENGTH_SHORT).show();return;}
            if(SystemClock.elapsedRealtime()-started>30000){error("No se ha confirmado la parada. Comprueba Termux antes de iniciar otra sesión.");return;}
            ui.postDelayed(()->pollStop(id),1000);
        });
    }
    private String send(String command,String mode){
        if(!("start".equals(command)||"stop".equals(command))||!("solo".equals(mode)||"lan".equals(mode)))throw new IllegalArgumentException();
        String token=UUID.randomUUID().toString();
        SharedPreferences p=activity.getSharedPreferences(PREFS,Context.MODE_PRIVATE);
        p.edit().putString("token",token).remove("result").commit();
        Intent callback=new Intent(activity,ResultReceiver.class).setData(Uri.parse("worldforge-result:"+token)).putExtra("token",token);
        PendingIntent pi=PendingIntent.getBroadcast(activity,token.hashCode(),callback,PendingIntent.FLAG_ONE_SHOT|(Build.VERSION.SDK_INT>=31?PendingIntent.FLAG_MUTABLE:0));
        Intent i=new Intent("com.termux.RUN_COMMAND").setClassName("com.termux","com.termux.app.RunCommandService");
        i.putExtra("com.termux.RUN_COMMAND_PATH","/data/data/com.termux/files/usr/bin/bash");
        i.putExtra("com.termux.RUN_COMMAND_ARGUMENTS",new String[]{"-c","cd \"$HOME/worldforge\" || exit 1; exec bash tools/mobile-app.sh \"$1\" \"$2\"","worldforge",command,mode});
        i.putExtra("com.termux.RUN_COMMAND_WORKDIR","/data/data/com.termux/files/home");
        i.putExtra("com.termux.RUN_COMMAND_BACKGROUND",true);
        i.putExtra("com.termux.RUN_COMMAND_COMMAND_LABEL","Worldforge IA móvil");
        // RunCommandService uses its own namespaced PendingIntent extra.
        i.putExtra("com.termux.RUN_COMMAND_PENDING_INTENT",pi);
        if(activity.startService(i)==null){pi.cancel();throw new IllegalStateException("Termux service not found");}
        return token;
    }
    private String result(String token){if(token==null)return null;SharedPreferences p=activity.getSharedPreferences(PREFS,Context.MODE_PRIVATE);return token.equals(p.getString("token",""))?p.getString("result",null):null;}
    public static final class ResultReceiver extends BroadcastReceiver {
        @Override public void onReceive(Context c,Intent i){
            SharedPreferences p=c.getSharedPreferences(PREFS,Context.MODE_PRIVATE);String token=i.getStringExtra("token");
            if(token==null||!token.equals(p.getString("token","")))return;
            Bundle b=i.getBundleExtra("result");if(b==null)return;
            String message=b.getInt("err",-1)==-1&&b.getInt("exitCode",-1)==0?("WF_ALREADY_STARTING".equals(b.getString("stdout","").trim())?"WF_ALREADY_STARTING":"OK"):b.getString("errmsg","");
            if(message==null||message.isEmpty())message=b.getString("stderr","Error de Termux (código "+b.getInt("exitCode",-1)+")");
            if(message==null||message.isEmpty())message="Error de Termux (código "+b.getInt("exitCode",-1)+")";
            p.edit().putString("result",message.substring(0,Math.min(400,message.length()))).apply();
        }
    }
    interface HealthCallback{void accept(JSONObject health);}
    private void probe(int id,HealthCallback cb){if(closed)return;io.execute(()->{JSONObject h=health();ui.post(()->{if(!closed&&generation==id)cb.accept(h);});});}
    private static JSONObject health(){
        HttpURLConnection c=null;
        try{
            c=(HttpURLConnection)new URL("http://127.0.0.1:8080/api/health").openConnection(java.net.Proxy.NO_PROXY);
            c.setInstanceFollowRedirects(false);c.setConnectTimeout(1000);c.setReadTimeout(5000);
            if(c.getResponseCode()!=200)return null;
            try(InputStream in=c.getInputStream();ByteArrayOutputStream out=new ByteArrayOutputStream()){
                byte[] buffer=new byte[1024];int n;while((n=in.read(buffer))!=-1){if(out.size()+n>8192)return null;out.write(buffer,0,n);}
                return new JSONObject(new String(out.toByteArray(),StandardCharsets.UTF_8));
            }
        }catch(Exception e){return null;}finally{if(c!=null)c.disconnect();}
    }
    void close(){closed=true;generation++;ui.removeCallbacksAndMessages(null);io.shutdownNow();}
}
