# Project memory

## Product intent & audience

- BhashaSetu AI: Indian civic-tech voice assistant for accessing government services.
- Target users: Indian citizens who need certificates/schemes info, especially non-English speakers (Gujarati, Hindi).
- Core services: Income Certificate, Caste Certificate, Residence Certificate, Government Schemes.
- Scope is application-only: no docs, PDFs, decks, videos, marketing pages, or proposals.

## Brand personality & voice

- Premium, trustworthy civic-tech tone; bridge-between-languages identity (BhashaSetu = "language bridge").
- Logo: speech-bubble-and-bridge motif built with Lucide icons.
- Tri-lingual: Gujarati, Hindi, English; entire UI and assistant answers switch with selector; choice persisted.
- Privacy-forward: never asks for Aadhaar, OTP, passwords, or bank details.

## Visual design & UX direction

- Palette: clean white base, navy-blue primary, subtle saffron and green accents (Indian civic palette, not flag-heavy).
- Components: reusable cards, header nav, language selector, large mic button, text input + send, conversation list, history panel.
- Voice UX: large mic button with live listening indicator; transcript editable before send; TTS with read-aloud, mute, stop; graceful fallback message when Web Speech API unavailable.
- Home greeting is fixed exact string: "નમસ્તે! Welcome to BhashaSetu AI. How can I help you with government services?"
- Responsive layout across mobile/desktop; service cards tap to open contextual conversation with document checklist.
- Conversation logic is real (not mock): asks state/district, explains eligibility, separates verified vs suggested documents, numbered steps, links only official Digital Gujarat / national portals; never invents fees, deadlines, or deep links.
- History: new chat, rename, switch, delete, clear-all; persisted in browser (localStorage).
- Browser caveat: speech input works best in Chrome/Edge; typing always works.

## Decisions, constraints & rationale

- Stack locked: React + TypeScript + Tailwind CSS + Lucide React via vite-react template.
- No extra UI/icon packages installed beyond allowed defaults.
- `@/` path alias maps to `src/`; used for all internal imports.
- Production build (`npm run build`) must pass; type errors fixed during integration.
- Existing files preserved where appropriate; additive wiring preferred.
- Assistant answers constrained to official-source facts to avoid hallucinating civic data.

## Open questions & assumptions

- Assuming `vite-react` template already had most components scaffolded; future changes may need structural discovery.
- No backend specified; conversation logic appears client-side rule/knowledge based — persistence and answer sourcing may need review if deeper integrations requested.
- Web Speech API availability assumed per-browser; no polyfill or server STT fallback implemented.
- No actual government API integration; portal links are surface-level references, not live data lookups.