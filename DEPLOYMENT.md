# Putting Study Corner online with GitHub Pages

GitHub Pages hosts static websites like this one for free. You only need a browser. No coding tools are required.

## 1. Create a GitHub account

Go to **github.com**, click **Sign up** and follow the steps. Your **username** will be part of your website address, so choose it carefully (short, lowercase, no spaces).

## 2. Create a new repository

1. When signed in, click the **+** at the top right and choose **New repository**.
2. **Repository name:** `study-corner`
3. Choose **Public**. GitHub Pages is free only for public repositories.
4. Do **not** tick "Add a README" (the project already has one).
5. Click **Create repository**.

## 3. Upload the files

1. Unzip `study-corner-stage8.zip` on your laptop.
2. Open the unzipped `study-corner` folder. You should see `index.html`, `css`, `js`, `data`, `assets`, etc.
3. On the new repository page, click the link **uploading an existing file**.
4. Select **everything inside** the `study-corner` folder (Ctrl + A) and drag it into the browser.
   - Drag the **contents**, not the `study-corner` folder itself. `index.html` must be at the top level of the repository, or the site will show a 404.
   - Use Chrome or Edge on your laptop: they upload folders (`css`, `js`, ...) correctly. Phone browsers usually can't.
5. Wait until all files finish uploading. Then, at the bottom, write a message like `First version of Study Corner` and click **Commit changes**.

Check: the repository's main page should list `index.html`, `404.html`, `README.md` and the folders `assets`, `css`, `data`, `js`.

**Hidden file note:** `.nojekyll` starts with a dot, so Windows may hide it and it might not upload. The site still works without it. To add it anyway: **Add file → Create new file**, name it `.nojekyll`, leave it empty and click **Commit changes**.

## 4. Turn on GitHub Pages

1. In the repository, click **Settings** (top menu).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **main** and the folder **/ (root)**, then click **Save**.
5. Wait 1–3 minutes, then refresh the page. A box appears saying **"Your site is live at …"**, with your link.

The address follows this pattern (with your own username):
`https://YOUR-USERNAME.github.io/study-corner/`

You can also see deployment progress in the **Actions** tab (a green tick means it's done).

## 5. Test the live site

Open the link on your laptop **and** your phone and check:

- [ ] Homepage loads with icons, fonts and the hero illustration
- [ ] Menu works on the phone (hamburger opens and closes)
- [ ] Courses page search and filters work
- [ ] All 3 lessons open and the maths looks like proper equations (not `$x + 5 = 12$`)
- [ ] "Mark as Completed" works and the Progress page updates
- [ ] The practice quiz runs to the end and appears in quiz history
- [ ] Contact form shows errors for empty fields, then the "not sent" message
- [ ] A wrong address (e.g. add `/abc` to the link) shows the "Page not found" page

Then paste your live link into the top of `README.md` (open the file on GitHub, click the ✏️ pencil, edit and commit).

## 6. Updating the site later

1. Make your changes (yourself, or by asking Claude and getting a new zip).
2. In the repository, click **Add file → Upload files**.
3. Drag in the changed files **with the same folder layout**. For example, upload a new `lessons.js` while viewing the `data` folder (or drag the whole `data` folder from the top level). Files with the same name are replaced.
4. Click **Commit changes**. The live site updates within a few minutes.

If a change doesn't appear, press **Ctrl + Shift + R** (hard refresh) because the browser may be showing an old copy.

**Before asking Claude for changes in a new chat:** on the repository page click **Code → Download ZIP** and attach that zip, so the latest version is the one being edited.

## Troubleshooting

| Problem | Fix |
|---|---|
| 404 "There isn't a GitHub Pages site here" | Wait a few minutes; check Settings → Pages shows branch **main**, **/ (root)**; make sure `index.html` is at the top level, not inside a `study-corner` folder. |
| Page loads but has no styling | The `css` folder didn't upload. Upload it again from the top level of the repository. |
| Maths shows as `$...$` or icons are missing | These load from the internet. Check your connection and hard-refresh. |
| A new file isn't showing | GitHub is case-sensitive: `Lessons.js` and `lessons.js` are different files. Keep names exactly as they are. |
