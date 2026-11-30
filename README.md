# Nurwahidah Razak – Personal Resume Website

**IMD318 Individual Project · Universiti Teknologi MARA (UiTM) Johor Branch, Segamat Campus**
Designed and developed by Nurwahidah Razak.

GitHub profile: **Coming Soon**
Live website: **Coming Soon** (add your GitHub Pages link here after publishing)

---

## 1. Project overview

A multi-page personal resume website that presents my personal brand, education, internship experience, skills, family, leadership activities, featured project, certificates and a reflection on the development process. It uses a **Playful Pastel** theme (professional and creative) and is written from scratch in **HTML5, CSS3 and JavaScript** – no templates, no website builders.

## 2. Website features

| Area | Features |
|------|----------|
| Pages | 13 HTML pages with the same header, navigation, footer and design |
| Home | Profile photo, typing animation, time-based greeting, scrolling marquee (pauses on hover/focus, Pause button), live Malaysia clock/date/day, quick navigation, education & internship summaries, featured project preview, interactive image map, favourite song player ("Standing By You" by Nish – official Spotify embed, never autoplays), contact buttons, Download Resume |
| Education | Timeline with real school logos for UiTM, SMK Labis, Sekolah Agama Labis and SK Sri Labis; visual summary table (logos, level icons, period bars, status badges); external social-media links (TikTok/Facebook) |
| Leadership | University activities plus three categories – Religious, Primary and Secondary School Achievements – with year timelines, result cards and icons |
| Family | Full names of father, mother, husband and son on the family cards |
| Biodata | New *My Interests & Hobbies* and *My Future Goals* sections |
| Clock | `Intl.DateTimeFormat` with `Asia/Kuala_Lumpur`, 12-hour with AM/PM, updates every second, no hard-coded dates |
| Scripting | Welcome notification, toast messages, typing effect, animated skill bars, scroll reveal, lightbox with keyboard controls, gallery filter, site search, responsive image map, copy-email button, email message form, back-to-top, active navigation indicator, mobile menu |
| Images | Original photos, thumbnails that open a lightbox, descriptive alt text, image map (`<map>` / `<area>`) with a mobile link list |
| Tables | Education summary, skills summary, certificate register, challenges table – all with `<caption>` and `scope`; the visual tables turn into stacked cards on phones |
| Multimedia | Official Spotify embed of my favourite song, `<video>` project walkthrough made from my own screenshots with captions (`.vtt`) – nothing autoplays. The original code-generated chime is still in `media/audio/` but is no longer shown on the site |
| Accessibility | Skip link, semantic landmarks, visible focus, keyboard-friendly controls, `prefers-reduced-motion` support, AA colour contrast |
| Resume | One-page navy/white/grey resume in `documents/resume.pdf` (source: `documents/resume.html`) |

## 3. Technologies used

HTML5 · CSS3 (variables, Flexbox, Grid, media queries, transitions, keyframe animations) · Vanilla JavaScript (ES6) · Google Fonts (Fredoka, Nunito, DM Sans) · GitHub Pages.

## 4. Folder structure

```
personal-portfolio/
├── index.html              Home
├── biodata.html            Biodata / About Me
├── education.html          Education
├── experience.html         Internship Experience
├── family.html             My Family (little family, parents side, in-laws)
├── skills.html             Skills and Expertise
├── leadership.html         Leadership and Activities
├── project.html            Featured Project (My Ambilan KKTK)
├── certificates.html       Certificates & Achievements
├── gallery.html            Gallery (Family, Personal, Education & Activities)
├── reflection.html         Project Reflection
├── sitemap.html            Sitemap + search
├── contact.html            Contact
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── favicon.svg
│   ├── logos/             (logo-uitm.png, logo-smk-labis.png, logo-sk-sri-labis.png,
│   │                       logo-sekolah-agama-labis.png, logo-kktk.png)
│   ├── portfolio-explorer-map.png        (image map artwork)
│   ├── profile-photo.jpg
│   ├── family/
│   │   ├── IMG_3158.jpeg   (My Little Family, main photo on the Family page)
│   │   ├── IMG_3198.jpeg   (My Family, parents side)
│   │   ├── IMG_9333.jpeg   (My In-Laws, husband's family)
│   │   └── thumbs/         (small versions used in the Gallery grid)
│   ├── family-photo-2.jpg, family-photo-3.jpg
│   ├── project-homepage.jpg
│   ├── project-information-portal.jpg
│   ├── project-institutional-info.jpg
│   ├── project-directory.jpg
│   ├── certificate-deans-award-sem1.jpg   (ID masked)
│   ├── certificate-deans-award-sem2.jpg   (ID masked)
│   ├── certificate-website-development.jpg (IC masked)
│   ├── certificate-industrial-training.jpg (IC masked)
│   └── thumbs/            (small versions of every photo, same file names)
├── documents/
│   ├── resume.pdf
│   └── resume.html        (source of the PDF)
├── media/
│   ├── audio/welcome-chime.mp3
│   └── video/project-walkthrough.mp4, project-walkthrough.vtt, project-walkthrough-poster.jpg
└── README.md
```

## 5. How to open the website locally

1. Unzip the folder.
2. Double-click `index.html` – it opens in your browser.
3. To edit, open any file in **Notepad++** (right-click → *Edit with Notepad++*), save, then refresh the browser.

> Fonts load from Google Fonts, so they appear only when you are online. Offline, the site uses similar system fonts.

## 6. How to add or replace images

1. Resize the photo (about 1600 px on the long side is enough) and save it in `images/`.
2. Save a small copy (about 560 px) with the **same file name** in `images/thumbs/`.
3. Keep the file name the same as the one you are replacing, **or** update every `src`/`href` that points to it.
4. Update the `alt` text so it describes the new photo.

**Adding internship photos:** copy a `<figure class="gallery-item">…</figure>` block in the *Internship highlights* section of `experience.html` and change the file names, alt text and caption. Use systematic names such as `internship-photo-1.jpg`.

## 6b. Institution logos

Logos are in `images/logos/` and are shown inside fixed square tiles with `object-fit: contain`, so they are never stretched.

- `logo-smk-labis.png`, `logo-sk-sri-labis.png`, `logo-sekolah-agama-labis.png` – the original files supplied by me.
- `logo-uitm.png` and `logo-kktk.png` – cropped from my own scanned certificates (no separate logo file was supplied). To use a cleaner version, save it with the **same file name** in `images/logos/`.

## 6c. Favourite song

The home page uses Spotify's official embed player for "Standing By You" by Nish (track `1RDuikq6dCy6SR55L187wA`). To change the song, open Spotify → *Share* → *Embed track*, and replace the track ID in the `<iframe src>` and in the "Listen on Spotify" link in `index.html`.

## 7. How to update personal information

- **Text on a page:** open that page's `.html` file in Notepad++ and edit the text.
- **"Last updated" date (every page footer):** open `js/script.js` and change `lastUpdated: "2026-11-27"` at the top. This date is **not** changed automatically – update it yourself each time you re-upload the site.
- **Skill percentages:** in `skills.html` change both the number and `--level:85%` for that skill.
- **Facebook link:** in `contact.html`, find the comment *Facebook: hidden until…*, replace `href="#"` with your real profile link and delete the word `hidden`.
- **Resume:** edit `documents/resume.html`, open it in Google Chrome, press **Ctrl + P** → *Destination: Save as PDF* → *Paper size: A4* → *Margins: None* → tick *Background graphics* → save over `documents/resume.pdf`.

## 8. How to create a GitHub repository

1. Sign up / log in at <https://github.com>.
2. Click **+** (top right) → **New repository**.
3. Repository name: e.g. `personal-portfolio` (or `yourusername.github.io` for a shorter link).
4. Set it to **Public**, tick **Add a README file** only if you are *not* uploading this README, then **Create repository**.

## 9. How to upload the website files

1. In the new repository, click **Add file → Upload files**.
2. Open the unzipped `personal-portfolio` folder on your computer, select **everything inside it** (all `.html` files and the `css`, `js`, `images`, `documents`, `media` folders and `README.md`) and drag it into the upload area. Folders keep their structure.
3. Write a commit message such as `Upload personal resume website` and click **Commit changes**.

> `index.html` must be in the top level of the repository, not inside another folder.

## 10. How to enable GitHub Pages from the `master` branch

New repositories are usually created with a branch called `main`. The assignment asks for **`master`**, so rename it first:

1. Repository → **Settings → General → Default branch** → click the ✏️/⇄ icon → rename `main` to `master` → **Update**.
   *(Alternative: Code tab → branch dropdown → View all branches → ✏️ rename.)*
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Branch: **master**, folder: **/ (root)** → **Save**.
5. Wait 1–3 minutes and refresh. The address appears at the top, e.g. `https://yourusername.github.io/personal-portfolio/`.
6. Copy the link into this README and into your submission.

## 11. How to test the published website

- Open every page from the navigation menu and from `sitemap.html`.
- Check the home-page clock ticks every second and shows the correct Malaysia date and day.
- Click thumbnails on the Gallery, Project and Certificates pages – the lightbox should open; try ←, → and Esc.
- Try the image map on the home page (desktop) and the link buttons that replace it on a phone.
- Click **Download Resume** – the PDF should download.
- Search for "internship" on the sitemap page.
- Open the site on your phone, or press **F12 → device toolbar** in Chrome, and check there is no sideways scrolling.
- In Chrome press **F12 → Console** – there should be no red errors.
- Check the WhatsApp, Instagram and Live Project links open in new tabs.

## Credits & media

All photographs and certificates belong to Nurwahidah Razak. Student ID and identity card numbers on certificates are masked. The welcome chime was generated with code for this website, and the walkthrough video was made from my own project screenshots. Icons are simple original SVG drawings. Fonts: Google Fonts (Open Font License).
