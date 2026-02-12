# iOS (Capacitor) Setup

## Prerequisites
- Xcode installed
- Xcode license accepted (`sudo xcodebuild -license`)
- CocoaPods installed

## Install dependencies
```bash
npm install
```

## Build and sync
```bash
npm run build:mobile
```

## Open iOS project
```bash
npm run cap:open:ios
```

## Notes
- Current iOS flow runs as a Capacitor wrapper against a running or deployed Next server URL.
- Default URL is `http://127.0.0.1:3000` for local simulator development.
- Override URL with `CAPACITOR_SERVER_URL`, for example:
  - `CAPACITOR_SERVER_URL=https://your-domain.com npx cap sync ios`
- This app currently relies on dynamic routes and server actions, so static `output: export` is not supported.
- Local/offline repository scaffolding exists and can be expanded in a later phase.
