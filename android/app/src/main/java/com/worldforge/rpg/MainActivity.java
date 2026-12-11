package com.worldforge.rpg;
import android.app.Activity;
import android.app.AlertDialog;
import android.os.Bundle;
import android.net.Uri;
import android.graphics.Color;
import android.content.Intent;
import android.webkit.*;
import android.widget.*;
import android.view.*;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashSet;
import org.json.JSONObject;
import java.util.Objects;

public class MainActivity extends Activity {
    private static final String LOCAL="https://appassets.androidplatform.net/assets/index.html";
    private static final int EXPORT=710, IMPORT=711;
    private byte[] pendingExport; private ValueCallback<Uri[]> pendingImport;
    private WebView web; private String remoteOrigin=""; private boolean offline=true; private boolean mobileConnected=false; private MobileLauncher mobileLauncher;
    @Override public void onCreate(Bundle b){super.onCreate(b);
        LinearLayout layout=new LinearLayout(this);layout.setOrientation(LinearLayout.VERTICAL);layout.setBackgroundColor(Color.rgb(17,23,24));
        if(android.os.Build.VERSION.SDK_INT>=35)layout.setOnApplyWindowInsetsListener((v,i)->{android.graphics.Insets a=i.getInsets(WindowInsets.Type.systemBars());v.setPadding(a.left,a.top,a.right,a.bottom);return i;});
        Button mobileButton=new Button(this);mobileButton.setText("IA móvil");layout.addView(mobileButton,new LinearLayout.LayoutParams(-1,-2));
        mobileLauncher=new MobileLauncher(this,mobileButton,this::openMobile,this::openLocal);mobileButton.setOnClickListener(v->mobileLauncher.showMenu());
        web=new WebView(this);web.setBackgroundColor(Color.rgb(17,23,24));layout.addView(web,new LinearLayout.LayoutParams(-1,0,1));setContentView(layout);
        WebSettings s=web.getSettings();s.setUserAgentString(s.getUserAgentString()+" WorldforgeAndroid");s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        WebViewAssetLoader loader=new WebViewAssetLoader.Builder().addPathHandler("/assets/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> cb,FileChooserParams params){
                if(pendingImport!=null)pendingImport.onReceiveValue(null);pendingImport=cb;
                try{Intent pick=new Intent(Intent.ACTION_OPEN_DOCUMENT);pick.addCategory(Intent.CATEGORY_OPENABLE);pick.setType("application/json");startActivityForResult(pick,IMPORT);return true;}catch(Exception ex){pendingImport=null;cb.onReceiveValue(null);return true;}
            }
        });
        configureExport();
        web.setWebViewClient(new WebViewClient(){
            @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest r){WebResourceResponse response=loader.shouldInterceptRequest(r.getUrl());if(response!=null&&r.getUrl().getPath()!=null&&r.getUrl().getPath().endsWith(".mjs"))response.setMimeType("text/javascript");return response;}
            @Override public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){if(!offline&&r.isForMainFrame()&&!isFinishing())new AlertDialog.Builder(MainActivity.this).setTitle(mobileConnected?"Servidor móvil no disponible":"PC no disponible").setMessage("Puedes reintentar o abrir la demo. La campaña permanece guardada en el servidor.").setNegativeButton("Demo",(d,w)->openLocal()).setPositiveButton("Reintentar",(d,w)->web.loadUrl(remoteOrigin+(mobileConnected?"/coop.html":"/"))).show();}
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){Uri u=r.getUrl();if(r.isForMainFrame()&&"worldforge".equals(u.getScheme())){if("connect".equals(u.getHost()))askServer();else if("offline".equals(u.getHost()))requestLocal();return true;}String o=u.getScheme()+"://"+u.getEncodedAuthority();if(offline&&o.equals("https://appassets.androidplatform.net"))return false;if(!offline&&o.equals(remoteOrigin))return false;return true;}
        });
        openLocal();
    }
    private void requestLocal(){if(offline){openLocal();return;}new AlertDialog.Builder(this).setTitle("Abrir demo sin conexión").setMessage("La campaña del servidor seguirá guardada. Para apagar la IA móvil utiliza el botón IA móvil > Detener.").setNegativeButton("Cancelar",null).setPositiveButton("Demo",(d,w)->openLocal()).show();}
    private void openLocal(){offline=true;mobileConnected=false;web.loadUrl(LOCAL);}
    private void openMobile(){offline=false;mobileConnected=true;remoteOrigin="http://127.0.0.1:8080";configureExport();web.loadUrl(remoteOrigin+"/coop.html");}
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] results){super.onRequestPermissionsResult(code,permissions,results);if(mobileLauncher!=null)mobileLauncher.permissionResult(code,results);}
    @Override protected void onDestroy(){if(mobileLauncher!=null)mobileLauncher.close();if(pendingImport!=null){pendingImport.onReceiveValue(null);pendingImport=null;}super.onDestroy();}
    private void askServer(){EditText e=new EditText(this);e.setSingleLine(true);e.setInputType(android.text.InputType.TYPE_CLASS_TEXT|android.text.InputType.TYPE_TEXT_VARIATION_URI);e.setText(getPreferences(0).getString("server","http://192.168.1.100:8080"));new AlertDialog.Builder(this).setTitle("Servidor Worldforge").setMessage("Dirección del PC en WiFi o Tailscale. No uses servidores desconocidos.").setView(e).setNegativeButton("Cancelar",null).setPositiveButton("Conectar",(d,w)->{try{String raw=e.getText().toString().trim();if(!raw.contains("://"))raw="http://"+raw;Uri u=Uri.parse(raw);if(!("http".equals(u.getScheme())||"https".equals(u.getScheme()))||u.getHost()==null||u.getUserInfo()!=null||u.getQuery()!=null||u.getFragment()!=null)throw new IllegalArgumentException();remoteOrigin=u.getScheme()+"://"+u.getEncodedAuthority();getPreferences(0).edit().putString("server",remoteOrigin).apply();offline=false;mobileConnected=false;configureExport();web.loadUrl(remoteOrigin+"/");}catch(Exception ex){Toast.makeText(this,"Dirección inválida",Toast.LENGTH_LONG).show();}}).show();}
    private void configureExport(){
        if(!WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER))return;
        try{WebViewCompat.removeWebMessageListener(web,"WFExport");}catch(Exception ignored){}
        HashSet<String> origins=new HashSet<>();origins.add("https://appassets.androidplatform.net");if(!remoteOrigin.isEmpty())origins.add(remoteOrigin);
        try{WebViewCompat.removeWebMessageListener(web,"WFDevice");}catch(Exception ignored){}
        WebViewCompat.addWebMessageListener(web,"WFDevice",origins,(view,message,sourceOrigin,isMainFrame,reply)->{if(!isMainFrame||!"status".equals(message.getData()))return;try{android.os.PowerManager pm=(android.os.PowerManager)getSystemService(POWER_SERVICE);JSONObject info=new JSONObject();info.put("thermal",android.os.Build.VERSION.SDK_INT>=29?pm.getCurrentThermalStatus():-1);info.put("saver",pm.isPowerSaveMode());info.put("free",new android.os.StatFs(getFilesDir().getPath()).getAvailableBytes());reply.postMessage(info.toString());}catch(Exception ignored){}});
        WebViewCompat.addWebMessageListener(web,"WFExport",origins,(view,message,sourceOrigin,isMainFrame,reply)->{
            if(!isMainFrame||pendingExport!=null)return;
            try{String raw=message.getData();if(raw==null||raw.length()>10_000_000)throw new IllegalArgumentException();JSONObject obj=new JSONObject(raw);String name=obj.optString("name","worldforge.json").replaceAll("[^A-Za-z0-9._-]","_");if(!name.endsWith(".json"))name+=".json";pendingExport=obj.getString("text").getBytes(StandardCharsets.UTF_8);
                Intent save=new Intent(Intent.ACTION_CREATE_DOCUMENT);save.addCategory(Intent.CATEGORY_OPENABLE);save.setType("application/json");save.putExtra(Intent.EXTRA_TITLE,name);startActivityForResult(save,EXPORT);
            }catch(Exception ex){pendingExport=null;Toast.makeText(this,"No se pudo exportar",Toast.LENGTH_LONG).show();}
        });
    }
    @Override protected void onActivityResult(int request,int result,Intent data){super.onActivityResult(request,result,data);
        if(request==EXPORT){byte[] bytes=pendingExport;pendingExport=null;if(result==RESULT_OK&&data!=null&&data.getData()!=null&&bytes!=null){try(OutputStream out=getContentResolver().openOutputStream(data.getData(),"wt")){if(out==null)throw new IllegalStateException();out.write(bytes);Toast.makeText(this,"Copia guardada",Toast.LENGTH_SHORT).show();}catch(Exception ex){Toast.makeText(this,"No se pudo guardar la copia",Toast.LENGTH_LONG).show();}}}
        if(request==IMPORT){ValueCallback<Uri[]> cb=pendingImport;pendingImport=null;if(cb!=null)cb.onReceiveValue(result==RESULT_OK&&data!=null&&data.getData()!=null?new Uri[]{data.getData()}:null);}
    }
    @Override protected void onPause(){super.onPause();if(web!=null)web.onPause();}
    @Override protected void onResume(){super.onResume();if(web!=null)web.onResume();}
    @Override public void onBackPressed(){if(web.canGoBack())web.goBack();else if(!offline)requestLocal();else super.onBackPressed();}
}
