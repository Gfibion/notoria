package app.lovable.f825c0baa3ad43d6871002575d74ac61;

import android.content.Context;
import android.content.SharedPreferences;
import java.util.UUID;

/** Private, durable handoff only; never a second note database. */
final class OverlayDraft {
    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("novaryn_overlay_draft", Context.MODE_PRIVATE);
    }
    static boolean write(Context context, String title, String text, boolean pending) {
        SharedPreferences p = prefs(context);
        String id = p.getString("id", "");
        if (id.isEmpty()) id = UUID.randomUUID().toString();
        return p.edit().putString("id", id).putString("title", title)
            .putString("text", text).putBoolean("pending", pending).commit();
    }
    static boolean acknowledge(Context context, String id) {
        SharedPreferences p = prefs(context);
        return id.equals(p.getString("id", "")) && p.getBoolean("pending", false)
            && p.edit().clear().commit();
    }
}
