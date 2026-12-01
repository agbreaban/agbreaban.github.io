# Academic website template

Extract the ZIP and open `index.html` in your browser. The styles, navigation, and collapsible abstracts work offline. You can move the folder to another computer or put it in a different directory. Keep the files and subfolders together.

## Personalize the site

1. Edit `index.html` to update the page title, description, biography, affiliation, email, and profile links. Replace links that use `example.com`.
2. Put your portrait in `images/` and update the image's `src` and `alt` attributes in `index.html`.
3. Replace `cv.pdf` with your CV. Replace the sample PDFs in `papers/` and update their links, titles, and abstracts in `index.html`.
4. To add a paper, copy an existing entry and give its abstract a unique ID. Use that same ID in the abstract button's `aria-controls` and the abstract panel's `id`.
5. To remove an unused section, delete both the section and its corresponding navigation link and separator.
6. To publish a sitemap, rename `sitemap.example.xml` to `sitemap.xml` and update the URL inside it to your published home page.

## Publish on GitHub Pages

1. Sign in to GitHub and open [New repository](https://github.com/new). Name the repository `YOUR-USERNAME.github.io`, replacing `YOUR-USERNAME` with your GitHub username. Select **Public**, turn on **Add README**, and create the repository.
2. In the repository's **Code** tab, choose **Add file → Upload files**. Open the extracted template folder and drag `index.html`, `cv.pdf`, and the four folders named `css`, `js`, `images`, and `papers` into the upload area. Select the files and folders inside the extracted folder so that `index.html` appears at the top level of the repository. You can also upload your completed `sitemap.xml` here.
3. Keep the folder names shown in the upload list and commit the files directly to `main`.
4. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then click **Save**.
5. Once the deployment is ready, click **Visit site** in **Settings → Pages**. Your home page will be at `https://YOUR-USERNAME.github.io`. GitHub says deployment can take up to 10 minutes.

To update your site, edit `index.html` on GitHub or upload the changed files again and commit them to `main`.
