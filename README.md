# Operation 2027: Same Brotherhood, New Mission
An interactive New Year greeting for Abu Laic from Alfaz Nawaz Khan Shrabon.

**Design:** a tactical mission HUD (gaming) combined with blueprints and gears (mechanical engineering). All graphics are original CSS/SVG.

**Stack:** HTML5, CSS3, vanilla JavaScript, Google Fonts.

## Files
`index.html` (content), `style.css` (design), `script.js` (interactions), `README.md`

## Run
Open `index.html` in a browser. Nothing needs `file://` workarounds. Fonts need internet; without it, fallback fonts appear.
Optional local server: `python -m http.server 8000`, then visit `http://localhost:8000`.

## Customize
- **Name:** search and replace `Abu Laic` / `ABU LAIC` / `আবু লাইচ` in `index.html`, and `ABU LAIC` in `script.js`.
- **Message:** edit the `<div class="panel letter">` block in `index.html`.
- **Colors:** edit the variables in `:root` in `style.css`. Fireworks colors are in `script.js`.
- **Sound:** visitors use the "Sound" button (off by default). To remove it, delete the button in `index.html` and the `$('#sound').onclick` block in `script.js`.

## Deploy: GitHub Pages
1. Create a public repository and upload the four files to its root.
2. Go to Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.

## Deploy: Vercel
1. Import the repository at vercel.com (Add New → Project).
2. Framework preset "Other", no build command, then Deploy.
