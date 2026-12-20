# Saurav Savaliya — Portfolio

Static website (no build step). Deployed on Netlify from this GitHub repository.

```
index.html          page content (HTML only)
favicon.ico         browser tab icon
css/style.css       all styling (colors are the variables at the top)
js/main.js          mobile menu, contact form (Netlify), resume download
js/effects.js       scroll bar, project filter, card tilt, counters, animations
js/i18n.js          EN/DE language switch, German texts, typing effect
images/             logo, favicons, profile photo
files/              downloadable resume (PDF)
```

## Common edits
- Change colors: top of `css/style.css` (`:root{...}`).
- Add/remove a project: copy or delete one `<div class="project-card">` block in `index.html`.
- German text of something you edited: `js/i18n.js` (the English text is the key).
- New resume: replace `files/Saurav_Savaliya_Resume.pdf` (keep the same name).
- Contact form: keep `data-netlify="true"` and the hidden `form-name` field in `index.html`.
