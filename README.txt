PC KEYBOARD PRO — OFFICIAL WEBSITE
===================================

WHAT IS INCLUDED
- Arabic and English pages in /ar and /en.
- 10 bilingual educational articles in /articles.
- Supplied APK at /downloads/pc-keyboard-pro.apk.
- Shared responsive CSS, small JS file, official APK-derived favicon/app icons, PWA manifest and social preview image.
- sitemap.xml, robots.txt, llms.txt, llms-full.txt and ai-information.html.
- Static HTML; no backend is required.

BEFORE PUBLISHING — REQUIRED
1. Replace every instance of https://ahmedddgad0-alt.github.io/PC-Keyboard-Pro with the actual HTTPS domain.
   The placeholder is used by canonical URLs, hreflang, sitemap, robots and metadata.
2. Upload the CONTENTS of this folder to the hosting web root.
3. Keep /ar, /en, /articles, /assets and /downloads at their current relative paths.
4. Open /ar/index.html and /en/index.html and test the download link.
5. Check that the deployed APK checksum matches the value below.

GITHUB PAGES
- Upload the folder contents to the repository publishing branch/root.
- Open repository Settings > Pages and select the publishing source.
- For a custom domain, configure DNS and HTTPS, then replace the domain placeholder
  and redeploy.

NETLIFY OR OTHER STATIC HOSTING
- Deploy this folder as the publish directory.
- Attach the real domain and enable HTTPS.
- Replace the domain placeholder everywhere and redeploy.

SEARCH ENGINE SETUP
Google Search Console:
- Add and verify the real domain.
- Submit https://ahmedddgad0-alt.github.io/PC-Keyboard-Pro/sitemap.xml after replacing the placeholder.
- Inspect the homepage and key pages and monitor indexing.
Documentation: https://developers.google.com/search/docs

Bing Webmaster Tools:
- Add and verify the site.
- Submit the sitemap and review crawl/index coverage.
Tool: https://www.bing.com/webmasters

VALIDATION
- HTML: https://validator.w3.org/nu/
- Rich Results test: https://search.google.com/test/rich-results
- PageSpeed Insights: https://pagespeed.web.dev/
- Check HTTP status codes, internal links, canonical and hreflang values after deployment.

SOURCE REVIEW AND CONTENT LIMITATIONS
The supplied archive contained an existing one-page site and the APK, but no Android
source project. APK resource/class strings were inspected. Identified references:
- "30+ Premium Themes"
- ShortcutLibraryActivity and ShortcutEngine
- Keyboard Resize Studio and ResizeActivity
- ThemeActivity
- LanguageCatalog and LanguagesActivity
- Android Clipboard APIs

The APK alone does not prove the full runtime behavior, developer identity, release
version, minimum Android version, data practices, retention behavior or network
services. The site does not claim direct PC connectivity, remote control, cloud sync,
user accounts, ratings, download counts, pricing or verified security guarantees.
The Windows shortcut tables are general educational reference material; behavior
varies by Windows version, app, device and input context.

PRIVACY
The delivered website is static and has no backend contact form or analytics code.
The Android app privacy section is intentionally cautious. Review source code,
permissions, dependencies and network behavior before publishing a definitive app
privacy statement. No official developer/support contact was provided.

SEO / GEO NOTES
- HTML content is directly available to crawlers; JavaScript is not required for main content.
- Each language has separate HTML URLs, canonical links and hreflang alternates.
- WebPage and SoftwareApplication JSON-LD are used on product pages; Article markup
  is used on articles. No fake ratings, offers, pricing or Organization identity.
- FAQ content is provided for users; FAQPage markup is omitted because Google removed
  FAQ rich-result support in 2026.
- llms.txt is an optional discovery aid, not a ranking or indexing mechanism. Google's
  guidance says llms.txt is not required for Search or generative AI features.
- No indexing or AI citation can be guaranteed.

APK FILE
- Size: 1,082,535 bytes (1057.2 KiB)
- SHA-256: c7a98ac16c29392e2fbf2e656d57db7aeb3b056dc79ef5b15df538c7ad046d37

Generated: 10 December 2026


CONTACT FORM + ADMIN DASHBOARD (FIREBASE)
=========================================
Files added: firebase-config.js, assets/contact.js, assets/admin.js, admin.html, firestore.rules.

1. Create a Firebase project at https://console.firebase.google.com/ (Spark/free plan is enough for this basic setup).
2. In Project settings > General > Your apps, create a Web app and copy its Firebase config into firebase-config.js.
3. In Authentication > Sign-in method, enable Email/Password.
4. In Authentication > Users, add your admin email and set a strong password.
5. Open the created user and copy its UID.
6. Create a Firestore database. Publish the rules from firestore.rules.
7. In Firestore, create collection `admins`, then document ID = the admin user's exact UID. Add field `enabled` with Boolean value `true`. Do not create an admin record for public users.
8. Deploy the website to GitHub Pages over HTTPS. The contact form writes to `contactMessages`; visitors can create messages but cannot read or edit them.
9. Open /admin.html, sign in with the admin account. Admin can read, mark read/new, and delete messages.

SECURITY NOTES
- Never put admin passwords, service-account JSON, or private server keys in the website.
- Firebase web config is public by design; Firestore Security Rules and Authentication enforce access.
- Keep Email/Password enabled only for intended admin accounts; do not expose public account registration.
- The admin page is noindex, but this is not security. Firestore rules are the actual access control.
- The form requires only the message; name, email and subject are optional.
- Configure Firebase Authorized domains to include your final GitHub Pages hostname.
- This project is static and uses Firebase's browser SDK via HTTPS; do not open it as file://. Test it on the deployed HTTPS site.

APP IDENTITY UPDATE
===================
- Browser-tab favicon, bookmarks, Apple touch icon and PWA icons use the supplied APK artwork.
- Navigation logo uses the same app artwork across Arabic, English and article pages.
- Social sharing preview uses a PNG image built from the app artwork.
- The supplied app-release.apk replaces the previous download file.
- GitHub Pages base URL and canonical/sitemap URLs are set to the current repository URL.
