# DIAMOND BOUTIQUE — women's clothing showroom, Запоріжжя (client project)

Client: Instagram @diamond_boutique_official_ (15,3K). Showroom «SHOWROOM ✦ CLOTHES», Запоріжжя, вул. Леоніда
Жаботинського, 20 · щодня 9:00–18:00, неділя до 16:00, онлайн 24/7 · розміри XS–XXL · відправка по Україні та світу ·
orders in **Direct** (no phone published). Brief 2026-12-02: white onebyone.ua style, photos from the last ~3 months.
Site: **Ukrainian only**, ₴, port **3058**, Chrome. Folder `~/Desktop/diamond`. GitHub **plvn-code/diamond-boutique** (public, `~/.local/bin/gh`). Vercel: vladgogal account, project **diamond-boutique-zp** → https://diamond-boutique-zp.vercel.app (framework nextjs, SSO off, env NEXT_PUBLIC_SITE_URL). Deploy: `vercel --global-config ~/.vercel-crm deploy --prod --yes` (or `~/Desktop/_ig/ship.sh <folder> diamond-boutique diamond-boutique-zp`); if the domain doesn't move, `vercel --global-config ~/.vercel-crm alias set <deployment url> diamond-boutique-zp.vercel.app`. CLI deploys only; noindex until launch. Commit + push + deploy after each finished task.


**Talk to the user in Russian.** The client section at the top of this file says who the client is, the languages and
the port. Read `docs/STATUS.md` first.

## How the site is put together
- Template source: `~/Desktop/_shoptpl` (white onebyone.ua style, from LAIMA/Brooklyn). Shared code is copied into a site
  with `~/Desktop/_ig/sync.sh <folder>` — it never touches the site's own files:
  `src/lib/site.ts` (facts, languages, currency, chat), `src/content.ts` (all brand copy), `scripts/catalog.py`,
  `src/data/`, `public/`, `src/app/site.css`, icons/OG image, `CLAUDE.md`, `docs/`. Fix shared bugs in the template, then sync.
- Languages: `site.langs` — first is the default (no URL prefix), the second (kz) lives under `/kz/…`.
  Texts are `{ ru, kz }`; `ru` is the **primary slot** (it holds Ukrainian on a Ukrainian site). Interface strings
  are Russian in code and go through `src/lib/ua.ts` on Ukrainian sites (`tr(lang, ru, kz, ua?)`).
- Orders: `/checkout` → `api/orders` → Telegram if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise the order text is
  sent to the brand's chat (`site.chat`: WhatsApp prefilled; Direct/Telegram/Viber — text copied, chat opened).
- Wordmark = text (`site.logoText`), or a traced PNG via `site.logo` (CSS mask).

## Commands
```bash
./scripts/restart.sh                          # build + restart preview on the port in .port
npm run lint && npx tsc --noEmit              # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/prep.py <name>                 # ~/Desktop/_ig/<name>.json → research/ (posts since 2026-09-01)
$PY -I scripts/fetch.py covers|<code>…        # photos → research/raw/<code>_<i>.jpg (CDN links expire in days → re-scrape)
$PY -I scripts/frames.py <code>…              # 10 frames per reel → research/raw/<code>_f0…f9.jpg
$PY -I scripts/covers.py <sheet> · rows.py <sheet> <code>…   # contact sheets → research/sheets
$PY -I scripts/build.py                       # catalog.py + raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start]…       # muted loops → public/video
$PY -I scripts/brand.py "WORD" "SUBLINE" ed1 ed2 ed3   # icon, apple-icon, OG image
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Raw frames are deleted after a build (low disk).

## Rules
- Only facts from the brand's Instagram (bio, captions, highlights). No invented prices, sizes, addresses, history.
- Cards are 2:3 (`RATIO` in catalog.py); avoid frames with two people or items on hangers when a worn shot exists.
- Never put state-driven classes on a `[data-reveal]` element. Check 390 px and 1440 px (and the second language).
