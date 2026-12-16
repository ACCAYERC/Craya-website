<div align="center">
  <img src="./public/craya-logo.png" alt="Craya Logo" width="84" />

  <h1>CRAYA</h1>
  <p>
    <strong>The notch that Windows never gave you. Built for your deep work.</strong>
  </p>
  <p>
    Official web storefront, interactive showcase, and 2-PC license activation backend for the Craya Windows desktop notch.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16.5-0D0F12?style=for-the-badge&logo=nextdotjs&logoColor=F8FAFC" alt="Next.js 16.5" />
    <img src="https://img.shields.io/badge/React-19-0D0F12?style=for-the-badge&logo=react&logoColor=A78BFA" alt="React 19" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-0D0F12?style=for-the-badge&logo=tailwindcss&logoColor=A78BFA" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Framer_Motion-15-0D0F12?style=for-the-badge&logo=framer&logoColor=A78BFA" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Supabase-Licensing-7C3AED?style=for-the-badge&logo=supabase&logoColor=F8FAFC" alt="Supabase Licensing" />
  </p>

  <br />

  <img src="./docs/gifs/notch-preview.gif" alt="Craya desktop notch live preview" width="760" />
  <p><sub>Top-edge Windows notch HUD — hover, click, or press <code>Alt + Space</code> to expand.</sub></p>
</div>

---

## Product Demos

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/gifs/music-hud.gif" alt="Craya Media and Lyrics HUD" width="100%" />
      <br />
      <strong>Media &amp; Synced Lyrics</strong>
      <br />
      <sub>Live Windows Media Session artwork, playback controls, seeking, and scrolling lyrics right inside the notch.</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/gifs/agents-hud.gif" alt="Craya AI Coding Agents Tracker" width="100%" />
      <br />
      <strong>AI Coding Agents</strong>
      <br />
      <sub>Monitor Google Antigravity, Kilo Code, Claude Code, Cursor, and Codex with live status and one-click approvals.</sub>
    </td>
  </tr>
</table>

---

## Inside Craya

| Module | Capability |
| --- | --- |
| **Overview HUD** | Floating top-bar command hub with local clock, weather, audio/mic toggles, and live network stats |
| **Media & Lyrics** | Native Windows Media Session controls with album art, timeline scrubbing, and synced lyrics |
| **AI Coding Agents** | Tracks Antigravity, Kilo Code, Claude Code, Cursor, and Codex status, models, and permission prompts |
| **Focus Timer** | Draggable focus ring and seven timer styles synced directly inside the notch pill |
| **Drop Shelf & Clipboard** | Drag files to the top notch for instant local Wi-Fi QR downloads plus pinned clipboard history |
| **Custom Translation** | Translate text across 28 languages with auto-detection and one-click copy |
| **Smart Insomnia** | Keep your screen unlocked during builds or AI runs with battery-saver limits |
| **System Monitor** | Real-time CPU, GPU, and memory rings with heaviest process sorting |
| **Downloads & Calendar** | Instant access to recent saved files, daily task reminders, and Screen Time breakdown |

---

## Web Stack & Endpoints

Built around Craya's midnight obsidian (`#0D0F12`) and deep violet (`#7C3AED` / `#8B5CF6`) visual system with motion-driven reveals, video showcases, a filterable screenshot gallery, and Supabase-backed licensing.

| Route / File | Purpose |
| --- | --- |
| [`src/app/page.tsx`](./src/app/page.tsx) | Full-bleed 4K hero, animated silk background, notch video demo, feature rail, gallery, pricing, and FAQ |
| [`src/app/success/page.tsx`](./src/app/success/page.tsx) | License key handoff view (`?key=CRYA-...`), one-click copy, installer download, and shortcut guide |
| [`src/app/api/license/generate/route.ts`](./src/app/api/license/generate/route.ts) | `POST` endpoint generating unique `CRYA-XXXX-XXXX-XXXX` keys (`max_machines: 2`) in Supabase |
| [`src/app/api/license/activate/route.ts`](./src/app/api/license/activate/route.ts) | `POST` endpoint binding up to 2 distinct `machineId` values per key (returns `409` when full) |
| [`src/app/api/license/status/route.ts`](./src/app/api/license/status/route.ts) | Status check endpoint reading active machine slot usage without consuming a slot |
| [`src/tauri/commands/license.rs`](./src/tauri/commands/license.rs) | Reference Rust/Tauri command showing how the Windows desktop app activates `machine_id` |

---

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env.local` in the project root:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_CRAYA_EXE_URL=https://your-download-host/Craya-Setup.exe
```

### 3. Run or build

```bash
npm run dev     # Start local Next.js dev server
npm run build   # Create production Turbopack build
npm run start   # Serve production build
```

---

<div align="center">
  <sub>Built for Windows 10 &amp; 11 (x64) · Powered by Next.js, Tailwind CSS, Framer Motion, and Supabase</sub>
</div>
