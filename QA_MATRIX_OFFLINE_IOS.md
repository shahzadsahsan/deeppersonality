# Offline-First iOS QA Matrix

## Preconditions
- App launched in iOS simulator/device via Capacitor
- Network disabled (Airplane mode) for offline checks

## Functional Matrix
1. Full assessment flow (offline)
- Start `full_assessment`
- Answer at least one full module
- Complete assessment
- Verify results summary + AI prompts render

2. Personality-only flow (offline)
- Start `personality_only`
- Complete flow
- Verify mode label and timestamps are correct

3. Quick 5-minute flow (offline)
- Start `personality_quick_5min`
- Verify module progress increases from 0% based on answered items
- Complete flow

4. Resume/relaunch continuity
- Start any mode
- Answer a few questions
- Force-close app
- Reopen and verify session resumes with saved responses

5. Delete data verification
- Complete any assessment
- Tap `Delete My Data`
- Confirm delete
- Verify opening prior token route shows not found

6. Export/share roundtrip
- On results screen tap `Copy Results`
- Tap `Copy Resume Key`
- Tap `Share Summary`
- Paste copied content into Notes and verify readability

7. UI/UX checks
- Verify safe-area spacing on iPhone with dynamic island
- Verify smooth snap-scroll question cards
- Verify haptic feedback on answer selection and completion
- Verify light and dark themes
