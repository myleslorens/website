MYLES LORENS — ULTIMATE WEBSITE

GET STARTED
1. Extract the complete ZIP folder.
2. Open the MYLESSHOP-blue-black folder.
3. Open index.html in your browser.
4. Keep the assets folder beside the HTML files.

PAGES
- index.html: Main homepage and category overview.
- player-career.html: PCM Story Hub with 100 storyline ideas and 100 fictional player profiles, search, filters, copy buttons and browser text-to-speech.
- editing.html: Football editing tools, apps, workflow and creator checklist.
- about.html: About the website and community.

NOTES
- The Discord buttons link to the supplied invite.
- The PCM LISTEN buttons use your browser's built-in text-to-speech voices.
- Editing app/resource links are external links; check each provider's current terms before downloading.
- This is a static website. No account system or server backend is required.

DESIGN UPDATE
- Added polish.css for a charcoal, electric-lime and warm-gold visual theme.
- Existing pages, assets, links and interactive features are preserved.

FINAL DESIGN UPDATE — ORANGE GALAXY
- All pages now share one theme.css design system.
- Palette: burnt orange, silver, warm gold and deep black.
- Added subtle nebula lighting, star specks and dark orbital/smoke swirl motifs.
- Existing page content, assets, navigation and interactive features are preserved.


ORANGE GALAXY UPDATE — STORY AUDIO SETUP
========================================
All site pages now use the unified orange galaxy stylesheet. The sixth game card
has been removed. The PCM story hub is audio-first: storyline cards show titles
and a Listen button; player cards show names only and a Listen button. Story
narration is requested from ElevenLabs using the Adam voice.

To run locally:
  1. Install Node.js 18 or newer.
  2. Set ELEVENLABS_API_KEY in your server environment (never put it in HTML).
     macOS/Linux: export ELEVENLABS_API_KEY="your_key"
     Windows PowerShell: $env:ELEVENLABS_API_KEY="your_key"
  3. Run: npm start
  4. Open http://localhost:3000

Deploy the project as a Node app and set ELEVENLABS_API_KEY as a private
environment variable in your hosting provider. Do not publish the key in files.
The Listen buttons require this server endpoint; opening the HTML directly as a
file will not provide ElevenLabs audio. ElevenLabs usage and voice availability
depend on your ElevenLabs account and plan.
