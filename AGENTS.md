# Architecture rules
- Keep launch presentation in a root-level SplashScreen wrapper, outside routing, so in-app navigation never replays it or changes incoming links.
- Use manifest-only home-screen installation without an app-shell service worker, so previews and returning users do not receive stale cached pages.