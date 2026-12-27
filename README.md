# FUTURE_FS_01 — Personal Professional Portfolio Website

A responsive, single-page developer portfolio built with HTML, CSS and vanilla JavaScript for the Future Interns Full Stack Web Development Task 1.

## Features
- Responsive desktop, tablet and mobile layout
- Home, About, Skills, Projects, Journey and Contact sections
- Animated typing headline
- Mobile navigation and active-section highlighting
- Scroll progress indicator
- Contact form with client-side validation and FormSubmit email delivery
- SEO metadata and social preview metadata
- Accessible labels, keyboard-friendly native controls and reduced-motion support
- No build tools or package installation required

## 1. Run locally
1. Extract the ZIP file.
2. Open the `FUTURE_FS_01` folder in Visual Studio Code.
3. Open `index.html` in a browser, or install the VS Code **Live Server** extension.
4. Right-click `index.html` → **Open with Live Server**.

This is a static website. You do not need Python, Node.js, npm or a database to run it.

## 2. Personalize your public links and contact form
Open `js/config.js` and replace:
- `YOUR_EMAIL@example.com` with your real email address
- `YOUR_GITHUB_USERNAME` with your GitHub username
- `YOUR_LINKEDIN_USERNAME` with your LinkedIn profile username/path

Save the file and refresh the browser.

### Contact form activation
The form uses FormSubmit (https://formsubmit.co/) to deliver messages to your email:
1. Put your real email address in `js/config.js`.
2. Deploy the website or test it through Live Server.
3. Submit the contact form once using a test message.
4. Open your inbox and click the FormSubmit activation/confirmation link.
5. Submit another test message. The form should then send messages to your inbox.

FormSubmit is a third-party service. Its availability, spam filtering and email delivery are controlled by that service. Do not put passwords, API secrets or private data in this static website.

## 3. Resume page
The `resume.html` page is included and linked from the homepage. Open it and choose **Print / Save as PDF** to create a PDF copy. Before sharing it, add your real contact details and verify every education/project detail.

## 4. Publish on GitHub Pages
1. Sign in to GitHub and create a **Public** repository named exactly `FUTURE_FS_01`.
2. Upload the contents of this folder (do not upload the ZIP file alone).
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. The public URL will appear in the Pages section.
7. Open the URL on mobile and desktop and test every section and the contact form.

## 5. Final quality checklist
- [ ] Replace email, GitHub and LinkedIn values in `js/config.js`.
- [ ] Check your name, education, skills and project descriptions for accuracy.
- [ ] Test navigation on desktop and mobile.
- [ ] Test the contact form and verify FormSubmit email activation.
- [ ] Check all links and spelling.
- [ ] Add screenshots to your GitHub repository if required.
- [ ] Confirm the repository is public and named `FUTURE_FS_01`.
- [ ] Submit the live URL and repository URL through the official Future Interns Task Submission Portal using your CIN ID.

## Technologies
HTML5, CSS3, Vanilla JavaScript, Google Fonts, FormSubmit (contact form delivery), GitHub Pages (hosting).

## Important
The project is complete as a static frontend. Real email delivery and your own social profile links require your personal email/profile URLs in `js/config.js`. Never publish private credentials or API keys in a public repository.
