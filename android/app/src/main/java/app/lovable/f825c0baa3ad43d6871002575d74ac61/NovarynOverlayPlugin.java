package app.lovable.f825c0baa3ad43d6871002575d74ac61;

import android.Manifest;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.PermissionState;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

@CapacitorPlugin(name = "NovarynOverlay", permissions = {
    @Permission(alias = "notifications", strings = {Manifest.permission.POST_NOTIFICATIONS})
})
public class NovarynOverlayPlugin extends Plugin {
    @PluginMethod public void status(PluginCall call) {
        call.resolve(new JSObject().put("allowed", Settings.canDrawOverlays(getContext()))
            .put("running", OverlayService.running));
    }
    @PluginMethod public void requestOverlayPermission(PluginCall call) {
        getActivity().startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
            Uri.parse("package:" + getContext().getPackageName())));
        call.resolve();
    }
    @PluginMethod public void start(PluginCall call) {
        if (!Settings.canDrawOverlays(getContext())) {
            call.reject("Allow display over other apps in Android settings first."); return;
        }
        if (!getActivity().hasWindowFocus()) {
            call.reject("Open Novaryn before launching the bubble."); return;
        }
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "notificationResult"); return;
        }
        launch(call);
    }
    @PermissionCallback private void notificationResult(PluginCall call) { launch(call); }
    private void launch(PluginCall call) {
        try {
            ContextCompat.startForegroundService(getContext(), new Intent(getContext(), OverlayService.class));
            call.resolve();
        } catch (Exception e) { call.reject("The floating editor could not start. Reopen Novaryn and try again."); }
    }
    @PluginMethod public void stop(PluginCall call) {
        getContext().stopService(new Intent(getContext(), OverlayService.class)); call.resolve();
    }
    @PluginMethod public void pendingDraft(PluginCall call) {
        SharedPreferences p = OverlayDraft.prefs(getContext());
        JSObject result = new JSObject();
        if (p.getBoolean("pending", false)) {
            result.put("draft", new JSObject().put("requestId", p.getString("id", ""))
                .put("title", p.getString("title", "")).put("text", p.getString("text", "")));
        }
        call.resolve(result);
    }
    @PluginMethod public void acknowledge(PluginCall call) {
        if (!OverlayDraft.acknowledge(getContext(), call.getString("requestId", ""))) {
            call.reject("Draft acknowledgement failed; the draft has been retained."); return;
        }
        OverlayService.acknowledged = true;
        getContext().stopService(new Intent(getContext(), OverlayService.class));
        call.resolve();
    }
    @Override protected void handleOnResume() {
        notifyListeners("draftReady", new JSObject(), true);
    }
}
