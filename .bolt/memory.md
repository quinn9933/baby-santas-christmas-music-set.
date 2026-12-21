# Project memory

## Product intent & audience

- Digital Christmas gift website: a cute refrigerator wall where magnetic vinyl records unlock Spotify songs plus personal notes; audience is a single recipient ("Baby") on laptop, with a Vietnamese/English mixed playful tone.
- Core flow: Welcome screen → fridge wall with drag-and-drop vinyl player → Secret Santa sticky-note board → Easter-egg gift reveal.
- Overall personality: playful, Christmas-y, personal, interactive — explicitly NOT romantic.

## Brand personality & voice

- Friend-sharing-music tone; Vietnamese copy mixed with English ("HOHOHO HELLO BABY", "BỎ DÔ ĐÂY NÀ", "LÊN NHẠC!").
- Cute, sticker-style messaging; avoid generic templates and romantic confessions.
- Welcome screen copy is fixed: big "HOHOHO HELLO BABY" headline, friendly paragraph, red "LÊN NHẠC!" CTA, small handwritten-style supporting caption below the button. No top caption above the headline, no bottom scrolling marquee — user prefers a clean, uncluttered welcome composition.

## Visual design & UX direction

- Palette: warm cream background, Christmas red (#D9433D-like) and forest/dark green accents; pastel note colors (cream, pale yellow, soft pink, mint green, light blue).
- Typography (updated): Be Vietnam Pro is the primary font for ALL Vietnamese text (body, buttons, captions, note-style text) — full Vietnamese accent support, no fallback glyphs. ExtraBold/Black for large headings. Playfair Display only for decorative English headings (e.g., the "HOHOHO HELLO BABY" headline), never for Vietnamese. Caveat was dropped because it lacked Vietnamese glyphs; handwritten-style touches are now bold italic Be Vietnam Pro.
- Illustration style: bold sticker look — chunky outlines, hand-drawn vinyl labels (tree, snowman, bells, Santa hat, wreath, sleigh), subtle stars/candy canes/Christmas stickers, floating decorations.
- Fridge wall: mint-green illustrated refrigerator, navy music-player magnet (display screen, glowing record slot, play/pause/eject, speaker grill), 6 draggable vinyls; drag hint text, snap-in + spinning animations, eject reset.
- Note board: dark green section, pastel sticky notes at playful rotations with magnet pins, soft shadows, responsive multi-column grid.
- Gift box: bouncing present → open → confetti/sparkles → message; second gift reveals a YouTube video preview.
- Motion: Framer Motion for vinyl hover/drag/snap/spin/eject, note pinning, gift reveal, screen transitions; respect reduced-motion; keep lightweight.
- Welcome screen: centered composition, generous whitespace, cream background extending naturally to bottom — no ticker/marquee elements (user explicitly dislikes them).
- Responsive: desktop-first (spacious drag-and-drop); mobile scales down and switches to tap-to-select.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind, Framer Motion, Spotify iFrame API, Supabase; lucide-react only for icons; `@/` path alias.
- Reusable components: WelcomeScreen, Refrigerator, MusicPlayerMagnet, VinylDisc, SpotifyPlayer, SongNote, SecretSantaNoteBoard, NoteComposer, EasterEggGift, ChristmasDecorations; centralized playlist config; separate data/Spotify/db/UI layers.
- 6 placeholder vinyl records with `spotifyUri/spotifyUrl/artwork` fields left empty — no invented track IDs; easy to swap real tracks later.
- Vinyl discovery progress tracked; unlocking ALL records enables Easter egg — separate from per-song personal notes.
- Supabase: `secret_santa_notes` table (id UUID, message required, signature nullable, created_at, updated_at); public read, owner-only write via RLS + Supabase Auth; env vars `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`, never hardcoded. No credentials stored in memory.
- If Supabase unconfigured: explain cloud storage unavailable, use localStorage only as temporary dev fallback; no fake success states or fake playback anywhere.
- Design-preview-first workflow: current build is a clickable style/flow preview (notes in-memory, functionality placeholder) pending user approval before wiring Spotify, Supabase, progress tracking, and YouTube reveal.
- Welcome screen refinement applied per user feedback: top caption "MỘT MÓN QUÀ NHỎ DÀNH CHO" removed, bottom marquee removed, Vietnamese typography switched to Be Vietnam Pro — everything else (palette, layout, copy, decorations) preserved. No unused imports left behind.
- Final messages fixed by user: Easter egg text and post-unveil Tet greeting; success toast "Your little note has been pinned!"; newest notes first; owner can edit/delete own notes; visitors read without login.

## Open questions & assumptions

- Awaiting user approval on the refined welcome screen; then preview adjustments for the rest (colors, fridge shape, record designs, layout, copy) before full functionality build.
- Real Spotify track IDs, artwork, and actual personal per-song notes not yet provided.
- Owner auth flow details (Supabase Auth email/password vs magic link) not yet specified.
- Exact unlock thresholds/UX for the YouTube gift (torn-open interaction) to be finalized in full build.
- Whether Be Vietnam Pro should also replace remaining decorative English-heading use of Playfair Display elsewhere in the app (currently welcome-screen only).