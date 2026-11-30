# Tutti Frutti V1.0
Upload all eight files to a new GitHub Pages repository. Use Chrome and your own Gemini API key. Voice uses the Flag Challenge V16 Gemini Live transport; unfamiliar answers use a separate Gemini Flash text validation request. Browser recognition uses one locale at a time (English/French/Persian cycling on restart), or select a fixed locale. Free quotas depend on Google. A rejected or unverified answer can be manually awarded a point using Review. Questions are curated and may repeat if the selected pool is exhausted. Internet required. No live API or microphone test was performed.

V2: Expanded Persian object vocabulary, Persian-first recognition for Object in mixed mode, and broader object validation. Other categories and voice playback unchanged.

V3: Balanced rotation across all selected categories; difficulty is a preference rather than a category exclusion. Each category appears once per full rotation, with least-used letter pairs preferred. Start a new game to use the new rotation.

V4: Removed Vegetable, Clothing and Singer; added Celebrity with multilingual examples and AI validation. Start a new game for the 16-category rotation. Existing saved games retain their original questions.

V5: Persian-first mixed recognition; records answer audio in mixed mode and sends it to Gemini Flash for direct multilingual validation when local recognition cannot validate an answer, including timeout. Microphone permission required; audio is sent to Google for validation, not saved by the app. Fixed-language modes retain browser recognition. Live API compatibility, quotas and latency require testing.

V6: Mobile mixed mode monitors microphone audio locally for speech followed by 650 ms of silence and submits the recording immediately, without waiting for browser final transcription or timeout. Desktop recognition unchanged. Mobile audio capture starts the countdown; browser recognition restarts do not reset it. If audio monitoring is unavailable, existing recognition and timeout fallback remain. Noise may trigger early submission; real-device testing required.

V7: Ported Flag V18 continuous recognition and dual readiness gate (recognition start + audio capture). Mobile recorder startup is awaited; speech-end monitor starts at readiness. Recorder fallback after readiness timeout remains available. No live device test.
