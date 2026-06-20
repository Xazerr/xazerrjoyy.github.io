# For Joy 💌

A little love-letter website — built for Joy Benedict, from you.

It opens as a sealed envelope, walks through your story, lists why
she's your favorite person, lays out the future you're building
together, asks her one playful question, and closes with a poem.

---

## 1. Open it in VS Code

1. Unzip / move the `joy-website` folder anywhere you like.
2. In VS Code: **File → Open Folder…** → select `joy-website`.
3. You should see this structure:

```
joy-website/
├── index.html        ← all the page content & copy
├── css/
│   └── style.css      ← all the styling
├── js/
│   └── script.js       ← all the interactions
├── images/             ← put real photos here (see step 3)
└── README.md
```

4. To preview it locally, install the **Live Server** extension in
   VS Code, then right-click `index.html` → **Open with Live Server**.
   (Just double-clicking `index.html` also works, but Live Server
   auto-refreshes when you save changes.)

---

## 2. The 3 things you'll most likely want to personalize

**a) The "together since" date** — open `js/script.js`, near the top:

```js
var RELATIONSHIP_START_DATE = "2024-06-20T00:00:00";
```

Change this to the actual date you got together. The counter on the
homepage recalculates automatically from this.

**b) Any of the wording** — everything readable on the page lives in
`index.html`. Search for the section you want (`id="story"`,
`id="favorite"`, `id="future"`, `id="poem"`, etc.) and edit the text
directly. No build step, no compiling — just save and refresh.

**c) Your sign-off name** — the poem currently signs off as "yours,
always." Feel free to swap in your own name or a nickname she calls
you, near the bottom of `index.html` (search for `poem-signoff`).

---

## 3. Adding real photos (optional but recommended 📸)

The "Memory Lane" section currently uses soft placeholder frames so
nothing breaks before you've added anything. To swap in real photos:

1. Drop your image files into the `images/` folder (e.g. `photo1.jpg`).
2. In `index.html`, find a block like this:

```html
<div class="memory-frame"><span>📍 our first call</span></div>
```

3. Replace it with:

```html
<div class="memory-frame memory-frame--photo">
  <img src="images/photo1.jpg" alt="Our first call" />
</div>
```

4. Add this small CSS snippet to the bottom of `css/style.css` once,
   the first time you do this:

```css
.memory-frame--photo { padding: 0; overflow: hidden; border-style: solid; }
.memory-frame--photo img { width: 100%; height: 100%; object-fit: cover; }
```

Repeat for as many frames as you like. You can also add more
`<div class="memory-frame">` blocks for extra photos — the grid
adjusts automatically.

---

## 4. Deploying to GitHub Pages (free hosting)

1. Create a new repository on GitHub (e.g. `for-joy`). Keep it public
   if you want the free Pages hosting on a `github.io` URL, or
   private if you have GitHub Pro/Team and want it private.
2. In VS Code's terminal (or any terminal), from inside the
   `joy-website` folder:

```bash
git init
git add .
git commit -m "for joy"
git branch -M main
git remote add origin https://github.com/<your-username>/for-joy.git
git push -u origin main
```

3. On GitHub: go to your repo → **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a
   branch**, set branch to `main` and folder to `/ (root)`, then
   **Save**.
5. Wait a minute or two, then your site will be live at:
   `https://<your-username>.github.io/for-joy/`

That's the link you send her. 💗

---

## 5. A couple of notes

- Everything is plain HTML/CSS/JS — no build tools, no dependencies,
  no npm install required. It'll run anywhere, forever, for free.
- The fonts (Caveat, Playfair Display, Quicksand) load from Google
  Fonts over the internet, so an internet connection is needed to see
  the intended look — which is true of basically anywhere you'd host
  this anyway.
- Reduced-motion and keyboard navigation are both supported, so it's
  comfortable to use for anyone, on anything.

