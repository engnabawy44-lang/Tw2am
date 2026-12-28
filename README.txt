Tw2am mobile prototype - version 3 (voice demo)

This is an early mobile-first PWA prototype, not a complete AI-powered product and not an Android APK.

Included:
- Arabic RTL mobile-first interface
- Four character choices; child can name/rename and change character
- Learning entry points for an existing lesson or a new topic
- Reading and writing practice demo with simple local answer feedback
- Local profile persistence on the same browser/device
- Experimental browser voice controls: speech-to-text microphone (when supported) and text-to-speech read-aloud
- PWA manifest and service worker

Important voice limitations:
- Voice controls use the browser's built-in speech APIs; they are not a live AI conversation.
- Microphone recognition generally requires Chrome and a secure HTTPS website (or localhost), plus microphone permission.
- Arabic recognition and Arabic voice availability depend on the browser, operating system, and installed speech services.

Not implemented:
- AI tutor or adaptive evaluation
- Natural two-way AI voice conversation
- Parent accounts, multiple child profiles, cloud sync
- PDF/image OCR and lesson extraction
- Production privacy, child-safety and backend infrastructure

Preview: open index.html in a modern browser. For microphone testing, host the folder on HTTPS and open it in Chrome on Android.
Install: on the HTTPS site, open Chrome menu > Add to Home screen / Install app.
