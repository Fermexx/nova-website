# Deploy NOVA with GitHub Pages

This guide uses GitHub Desktop and GitHub's website. No code editing is required. Publishing and pushing make files available on GitHub, so do these steps only when you have approved them.

## Before you start

- Install GitHub Desktop from https://desktop.github.com/ if needed, then sign in to the GitHub account that owns the website repository.
- GitHub Free supports Pages for public repositories. A Pages website is public. Review the files for private information before publishing.
- Use a repository dedicated to the website. Keep the NOVA Browser application in its existing location.

## Connect an existing repository

1. In GitHub Desktop, choose File → Clone repository. Select the website repository from GitHub.com or paste its HTTPS URL in the URL tab.
2. Choose a new local folder and clone it. If the repository already contains a website or application files, stop and review them before copying anything.
3. Open the cloned folder in File Explorer. Copy the contents of this nova-website folder into the root of the clone. Include .nojekyll, all five HTML files, the assets folder, and the downloads folder. The installer is about 45.3 MiB, so use GitHub Desktop for the local commit and approved push. GitHub’s web uploader has a 25 MiB limit. Do not copy the .git folder. Avoid replacing existing files without reviewing them.
4. In GitHub Desktop, review the changed files. Enter a summary such as “Prepare NOVA website” and select Commit to main, or the branch you intend to use.
5. When you approve uploading these changes, select Push origin. If you use a separate branch, merge it into the branch selected for Pages when approved.

## Create a new repository instead

1. In GitHub Desktop, choose File → Add local repository and select the nova-website folder.
2. Review the staged files, enter a commit summary and commit to main. Configure your own Git identity in Desktop if prompted.
3. When you approve making the repository public, select Publish repository. Choose the intended owner and repository name. For GitHub Free, use a public repository for Pages.

## Enable Pages

1. On GitHub, open the website repository and select Settings → Pages.
2. Under Build and deployment, set Source to Deploy from a branch.
3. Select the branch containing index.html and choose /(root). Select Save when you are ready to publish.
4. Wait for the Pages deployment to finish. The Pages settings screen will show the site address when it is available. Open it and check all five pages.

## If the site is missing

- Confirm index.html and the assets folder are at the root of the selected branch.
- Check the repository's Actions tab for the Pages deployment status.
- Check that the selected branch contains the latest approved commit.

## Reference

https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
