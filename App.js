import { useCallback, useEffect, useRef, useState } from "react";
import { BackHandler, Platform, RefreshControl } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import * as Linking from "expo-linking";
import { StatusBar } from "expo-status-bar";
import { WebView } from "react-native-webview";

// During local dev, point to your Flask IP
const START_URL = "http://172.20.10.12:5000";

// Allow both host forms (with/without port), plus localhost variants
const IN_APP_HOSTS = [
  "172.20.10.12",
  "172.20.10.12:5000",
  "localhost",
  "localhost:5000",
  "127.0.0.1",
  "127.0.0.1:5000",
  "your-domain.com" // add prod domain later
];

export default function App() {
  const webRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Android back button support
  useEffect(() => {
    if (Platform.OS !== "android") return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (canGoBack && webRef.current) {
        webRef.current.goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [canGoBack]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    webRef.current?.reload();
    setTimeout(() => setRefreshing(false), 700);
  }, []);

  const onShouldStartLoadWithRequest = (req) => {
    try {
      const url = new URL(req.url);
      const host = url.host;       // "172.20.10.12:5000"
      const hostname = url.hostname; // "172.20.10.12"
      const inApp = IN_APP_HOSTS.includes(host) || IN_APP_HOSTS.includes(hostname);
      if (!inApp) {
        Linking.openURL(req.url);  // open truly external sites outside the app
        return false;
      }
      return true;
    } catch {
      return true;
    }
  };

  // Debug where WebView is navigating (watch Metro logs)
  const handleNavChange = (nav) => {
    setCanGoBack(nav.canGoBack);
    console.log("nav change:", nav.url);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
        <StatusBar style="auto" />
        <WebView
          ref={webRef}
          source={{ uri: START_URL }}
          onNavigationStateChange={handleNavChange}
          setSupportMultipleWindows={false}
          javaScriptEnabled
          domStorageEnabled
          geolocationEnabled
          originWhitelist={["*"]}
          sharedCookiesEnabled
          thirdPartyCookiesEnabled
          javaScriptCanOpenWindowsAutomatically
          onShouldStartLoadWithRequest={onShouldStartLoadWithRequest}
          startInLoadingState
          pullToRefreshEnabled={Platform.OS === "android"}
          refreshControl={
            Platform.OS === "ios" ? (
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            ) : undefined
          }
          allowFileAccess
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
