package app.nirig.kids;

import android.os.Bundle;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Back goes one screen back in the app, and leaves the app only from its first screen
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                getBridge().getWebView().evaluateJavascript(
                    "!!(window.nirigBack && window.nirigBack())",
                    (handled) -> { if (!"true".equals(handled)) moveTaskToBack(true); }
                );
            }
        });
    }
}
