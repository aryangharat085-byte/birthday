RIDDHU × ARU — BIRTHDAY WEBSITE
================================

FILES
-----
index.html  - The website structure and written content
style.css   - All styling, colours, responsive layout and animations
script.js   - Interactive features, local file pickers, and personalization
README.txt  - Instructions for customizing and hosting

OPEN IT ON YOUR LAPTOP
----------------------
1. Double-click index.html to preview in your browser (Chrome or Edge recommended).
2. Internet access is needed for Google Fonts; the site still works if fonts cannot load.

SELECT PHOTOS & AUDIO FROM FILES (BUILT-IN)
-------------------------------------------
Photos:
- Click any "+ Add your photo" card, click the "Select photo" button on a frame,
  drag & drop an image onto a frame, or click "Select multiple photos from files".
- Your chosen photos are saved locally in your browser's IndexedDB so they remain
  loaded when you refresh on the same browser.

Audio:
- Click "Choose audio" in the top bar (or inside the Music / Gift 02 modal) to
  select any MP3, WAV, M4A, or OGG file from your computer.
- Click "Play <song>" to play or pause. Your chosen song is also saved locally
  in your browser.
- Use "Reset saved photos & audio" below the gallery to clear saved local media.

NOTE ON HOSTING / SHARING A PUBLIC LINK
---------------------------------------
Files chosen via the browser file picker stay stored only on the device/browser
where you picked them. If you publish the site online (e.g. GitHub Pages or Netlify)
so Riddhu can open it on her own phone with your photos and song preloaded:
1. Put your photos in an "images" folder and replace the placeholders in index.html
   (or set default image paths).
2. Set CONFIG.songUrl in script.js to a hosted MP3/OGG file URL you are allowed to share.

PERSONALIZE THE TEXT & QUIZ
---------------------------
1. Open script.js in VS Code or Notepad.
2. Edit CONFIG.herName, CONFIG.yourName, CONFIG.reasons, CONFIG.notes, CONFIG.quiz,
   CONFIG.gifts, and CONFIG.birthday (YYYY-MM-DD).
