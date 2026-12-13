# Architecture decisions

- Keep the Android floating editor in a Capacitor plugin/service; submit drafts to the existing WebView WatermelonDB store through a durable native handoff, and acknowledge only after that store confirms the write, so Android cannot create a divergent note store.
- Keep the browser Document Picture-in-Picture implementation separate from Android's native overlay service, because browser floating-window support and Android system overlays use different APIs and permissions.