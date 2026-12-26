package app.lovable.f825c0baa3ad43d6871002575d74ac61;

import android.app.*;
import android.content.*;
import android.content.pm.ServiceInfo;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.*;
import android.provider.Settings;
import android.text.*;
import android.view.*;
import android.widget.*;

/** User-started foreground overlay. All actual note writes are done by the WebView. */
public class OverlayService extends Service {
    static volatile boolean running = false;
    static volatile boolean acknowledged = false;
    private WindowManager manager;
    private View window;
    private WindowManager.LayoutParams params;
    private EditText title, text;
    private boolean loading;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable persist = () -> store(false);
    private final Runnable permissionCheck = new Runnable() {
        public void run() {
            if (!Settings.canDrawOverlays(OverlayService.this)) { stopSelf(); return; }
            handler.postDelayed(this, 2000);
        }
    };
    @Override public IBinder onBind(Intent intent) { return null; }
    @Override public void onCreate() {
        super.onCreate();
        acknowledged = false;
        manager = (WindowManager) getSystemService(WINDOW_SERVICE);
    }
    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && "stop".equals(intent.getAction())) { stopSelf(); return START_NOT_STICKY; }
        if (!Settings.canDrawOverlays(this)) { stopSelf(); return START_NOT_STICKY; }
        NotificationManager notifications = getSystemService(NotificationManager.class);
        notifications.createNotificationChannel(new NotificationChannel("quick_note", "Floating quick note", NotificationManager.IMPORTANCE_LOW));
        PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        PendingIntent stop = PendingIntent.getService(this, 1, new Intent(this, OverlayService.class).setAction("stop"), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification notification = new Notification.Builder(this, "quick_note")
            .setSmallIcon(android.R.drawable.ic_menu_edit).setContentTitle("Novaryn quick note")
            .setContentText("Tap the bubble to write. Stop it here when finished.").setContentIntent(open)
            .addAction(new Notification.Action.Builder(null, "Stop bubble", stop).build()).setOngoing(true).build();
        try {
            if (Build.VERSION.SDK_INT >= 34) startForeground(701, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            else startForeground(701, notification);
            running = true;
            if (window == null) showBubble();
            handler.removeCallbacks(permissionCheck); handler.post(permissionCheck);
        } catch (Exception e) { stopSelf(); }
        return START_NOT_STICKY; // never launch on boot or restart after system dismissal
    }
    private int dp(int n) { return Math.round(n * getResources().getDisplayMetrics().density); }
    private GradientDrawable background() {
        GradientDrawable bg = new GradientDrawable(); bg.setColor(Color.rgb(250, 248, 245));
        bg.setCornerRadius(dp(16)); bg.setStroke(dp(1), Color.rgb(46, 92, 53)); return bg;
    }
    private void removeWindow() {
        if (window != null) { try { manager.removeView(window); } catch (Exception ignored) {} window = null; }
    }
    private void mount(View view, int width, int height, boolean editable) {
        int x = params == null ? dp(16) : params.x, y = params == null ? dp(120) : params.y;
        removeWindow();
        params = new WindowManager.LayoutParams(width, height, WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            editable ? WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL : WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT);
        params.gravity = Gravity.TOP | Gravity.LEFT; params.x = x; params.y = y;
        params.softInputMode = WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE;
        window = view;
        try { manager.addView(window, params); } catch (Exception e) { window = null; stopSelf(); }
    }
    private void showBubble() {
        title = null; text = null;
        Button bubble = new Button(this); bubble.setText("N"); bubble.setContentDescription("Open Novaryn quick note");
        bubble.setTextColor(Color.rgb(46, 92, 53)); bubble.setBackground(background());
        mount(bubble, dp(60), dp(60), false);
        drag(bubble, true);
    }
    private Button button(String label, LinearLayout parent, View.OnClickListener action) {
        Button b = new Button(this); b.setText(label); b.setTextSize(12); b.setOnClickListener(action);
        parent.addView(b, new LinearLayout.LayoutParams(0, dp(48), 1)); return b;
    }
    private void showEditor() {
        LinearLayout panel = new LinearLayout(this); panel.setOrientation(LinearLayout.VERTICAL);
        panel.setPadding(dp(8), dp(8), dp(8), dp(8)); panel.setBackground(background());
        TextView header = new TextView(this); header.setText("Novaryn • drag to move"); header.setTextColor(Color.rgb(46, 92, 53));
        header.setPadding(dp(8), dp(8), dp(8), dp(8)); panel.addView(header); drag(header, false);
        title = new EditText(this); title.setHint("Title"); title.setSingleLine(); title.setTextColor(Color.BLACK);
        title.setFilters(new InputFilter[]{new InputFilter.LengthFilter(200)}); panel.addView(title);
        text = new EditText(this); text.setHint("Write a quick note…"); text.setTextColor(Color.BLACK);
        text.setGravity(Gravity.TOP); text.setInputType(android.text.InputType.TYPE_CLASS_TEXT | android.text.InputType.TYPE_TEXT_FLAG_MULTI_LINE | android.text.InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
        text.setFilters(new InputFilter[]{new InputFilter.LengthFilter(100000)});
        panel.addView(text, new LinearLayout.LayoutParams(-1, 0, 1));
        loading = true;
        SharedPreferences p = OverlayDraft.prefs(this);
        title.setText(p.getString("title", "")); text.setText(p.getString("text", "")); loading = false;
        boolean pending = p.getBoolean("pending", false);
        title.setEnabled(!pending); text.setEnabled(!pending);
        TextView info = new TextView(this); info.setText(pending ? "Draft waiting for Novaryn. Tap Save to retry." : "Save / Maximize opens Novaryn to finish saving.");
        info.setTextSize(12); info.setTextColor(Color.DKGRAY); panel.addView(info);
        LinearLayout actions = new LinearLayout(this); panel.addView(actions);
        button("Save ↗", actions, v -> submit());
        button("Maximize", actions, v -> submit());
        button("−", actions, v -> { if (store(pending)) showBubble(); });
        button("Stop", actions, v -> { if (store(pending)) stopSelf(); });
        TextView resize = new TextView(this); resize.setText("↘ Resize"); resize.setTextColor(Color.DKGRAY); resize.setGravity(Gravity.RIGHT); panel.addView(resize);
        resize.setOnTouchListener(new View.OnTouchListener() {
            float x, y; int width, height;
            public boolean onTouch(View v, android.view.MotionEvent e) {
                if (e.getAction() == MotionEvent.ACTION_DOWN) { x=e.getRawX(); y=e.getRawY(); width=params.width; height=params.height; return true; }
                if (e.getAction() == MotionEvent.ACTION_MOVE) {
                    params.width = Math.max(dp(280), Math.min(getResources().getDisplayMetrics().widthPixels, width+(int)(e.getRawX()-x)));
                    params.height = Math.max(dp(300), Math.min(getResources().getDisplayMetrics().heightPixels, height+(int)(e.getRawY()-y)));
                    clamp(); update(); return true;
                } return true;
            }
        });
        TextWatcher watcher = new TextWatcher() {
            public void beforeTextChanged(CharSequence s,int start,int count,int after) {}
            public void onTextChanged(CharSequence s,int start,int before,int count) {
                if (!loading) { handler.removeCallbacks(persist); handler.postDelayed(persist, 500); }
            }
            public void afterTextChanged(Editable e) {}
        };
        title.addTextChangedListener(watcher); text.addTextChangedListener(watcher);
        mount(panel, Math.min(dp(350), getResources().getDisplayMetrics().widthPixels), dp(420), true);
    }
    private boolean store(boolean pending) {
        handler.removeCallbacks(persist);
        if (title == null || text == null) return true;
        if (OverlayDraft.prefs(this).getBoolean("pending", false)) return true;
        boolean ok = OverlayDraft.write(this, title.getText().toString(), text.getText().toString(), pending);
        if (!ok) Toast.makeText(this,"Draft could not be retained. Please try again.",Toast.LENGTH_LONG).show();
        return ok;
    }
    private void submit() {
        if (title.getText().toString().trim().isEmpty() && text.getText().toString().trim().isEmpty()) {
            Toast.makeText(this,"Write something before saving.",Toast.LENGTH_SHORT).show(); return;
        }
        if (!store(true)) return;
        title.setEnabled(false); text.setEnabled(false);
        try {
            startActivity(new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP));
            showBubble();
        } catch (Exception e) { Toast.makeText(this,"Open Novaryn to finish saving your retained draft.",Toast.LENGTH_LONG).show(); }
    }
    private void clamp() {
        params.x=Math.max(0,Math.min(params.x,Math.max(0,getResources().getDisplayMetrics().widthPixels-params.width)));
        params.y=Math.max(0,Math.min(params.y,Math.max(0,getResources().getDisplayMetrics().heightPixels-params.height)));
    }
    private void update() { if (window != null) { try { manager.updateViewLayout(window, params); } catch (Exception e) { stopSelf(); } } }
    private void drag(View target, boolean openOnTap) {
        target.setOnTouchListener(new View.OnTouchListener() {
            float x,y; int left,top; boolean moved;
            public boolean onTouch(View v, MotionEvent e) {
                if (e.getAction()==MotionEvent.ACTION_DOWN) { x=e.getRawX(); y=e.getRawY(); left=params.x; top=params.y; moved=false; return true; }
                if (e.getAction()==MotionEvent.ACTION_MOVE) {
                    if (Math.abs(e.getRawX()-x)+Math.abs(e.getRawY()-y)>dp(6)) moved=true;
                    params.x=left+(int)(e.getRawX()-x); params.y=top+(int)(e.getRawY()-y); clamp(); update(); return true;
                }
                if (e.getAction()==MotionEvent.ACTION_UP && !moved && openOnTap) showEditor();
                return true;
            }
        });
    }
    @Override public void onDestroy() {
        if (!acknowledged) store(false);
        handler.removeCallbacksAndMessages(null); removeWindow(); running=false;
        stopForeground(STOP_FOREGROUND_REMOVE); super.onDestroy();
    }
}
