// PERSONALIZE THIS FILE: replace the sample reasons, quiz answers, notes and gift messages.
const CONFIG = {
  herName: "Riddhu",
  yourName: "Aru",
  // Optional: paste a direct link to a song you are allowed to share, or choose an audio file on the page.
  songUrl: "",
  birthday: "", // Use YYYY-MM-DD, e.g. 2026-11-05. If blank, set it in the page.
  reasons: [
    "The way you make an ordinary moment feel like my favourite part of the day.",
    "Your smile has a talent for making everything feel a little lighter.",
    "You can be completely yourself with me — and I love that.",
    "The little things you do that you probably don't even notice.",
    "The way you make memories out of the simplest plans.",
    "Your heart, your courage, and the person you're becoming.",
    "The sound of your laugh when something is genuinely funny.",
    "How even a small message from you can change my mood.",
    "All the tiny details that make you unmistakably you.",
    "Because being on your team is one of my favourite things."
  ],
  notes: {
    sad: {title:"For the days that feel heavy", text:"Hey, my Riddhu. You don't have to be okay every second. Take a breath, drink some water, and give yourself the kindness you'd give someone you love. You don't have to solve everything tonight. I'm cheering for you, always. — Aru ♡"},
    miss: {title:"Consider this your virtual hug", text:"Imagine me giving you the longest, safest hug and refusing to let go for at least five extra seconds. Until I can give you the real one, here's a little reminder: distance can't make you any less important to me. — Aru ♡"},
    angry: {title:"Okay, let's take a breath", text:"You're allowed to be upset, and your feelings matter. I don't want to win an argument; I want us to understand each other. When you're ready, let's talk gently, listen properly, and figure it out together. — Aru ♡"},
    sleep: {title:"A little midnight calm", text:"Unclench your jaw, relax your shoulders, and take one slow breath. You have done enough for today. Let tomorrow wait outside the door for a while. I hope your dreams are soft and your sleep is peaceful. Goodnight, Riddhu. — Aru ♡"},
    doubt: {title:"Look at you, shining", text:"You are allowed to be a work in progress and still be proud of yourself. One hard day does not define you. I hope you see even a little of the strength, warmth, and possibility that I see in you. One step at a time, okay? — Aru ♡"},
    love: {title:"In case you forgot", text:"I care about your happiness, your peace, your dreams, and all the little things that make you who you are. You don't need to earn kindness or be perfect to deserve it. I'm really glad you're in my world. — Aru ♡"}
  },
  quiz: [
    {q:"What is the best part of my day?", options:["Talking to you","Doing homework","Sleeping all day","Scrolling endlessly"], answer:0, feedback:"It's the little moments with you. ♡"},
    {q:"What should our next date include?", options:["A tiny adventure","A boring meeting","Only chores","No snacks allowed"], answer:0, feedback:"A little adventure with you sounds perfect. ✨"},
    {q:"What's the most important relationship superpower?", options:["Always being right","Listening and being kind","Winning every argument","Reading minds"], answer:1, feedback:"Listening, kindness, and understanding — always. ♡"},
    {q:"Who deserves to feel extra loved today?", options:["The moon","A random cat","Riddhu, obviously","The cake"], answer:2, feedback:"Correct answer: the birthday girl, always. 🎂"}
  ],
  gifts: {
    date: {title:"Your date voucher 🎟️", text:"This voucher is redeemable for one date planned around what YOU love. You choose the vibe, the snacks, and the playlist. I'll handle the details. Let's pick a day together!"},
    playlist: {title:"Our soundtrack 🎧", text:"A song can hold a whole memory. Choose an audio file directly from your device below, or paste a direct audio link under CONFIG.songUrl in script.js."},
    promise: {title:"One little promise 🎁", text:"I promise to keep learning how to love you well: to listen, to be honest, to celebrate your wins, and to make room for the real you — on easy days and difficult ones too."}
  }
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// IndexedDB helper for persisting locally selected photos & audio across reloads.
const MediaStore = (() => {
  const DB_NAME = "riddhu-birthday-media";
  const STORE_NAME = "files";

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("IndexedDB unavailable"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function save(key, value) {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      return false;
    }
  }

  async function load(key) {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  async function clearAll() {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      return false;
    }
  }

  return { save, load, clearAll };
})();

const modal = $("#modal");
const modalPhoto = $("#modal-photo");
const modalActions = $("#modal-actions");

function openModal(title, text, kicker = "A LITTLE SURPRISE", options = {}) {
  $("#modal-title").textContent = title;
  $("#modal-copy").textContent = text;
  $("#modal-kicker").textContent = kicker;

  if (options.imageUrl) {
    modalPhoto.src = options.imageUrl;
    modalPhoto.alt = title;
    modalPhoto.hidden = false;
  } else {
    modalPhoto.removeAttribute("src");
    modalPhoto.hidden = true;
  }

  modalActions.replaceChildren();
  if (Array.isArray(options.actions) && options.actions.length) {
    options.actions.forEach(({ label, onClick }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "primary-button";
      btn.textContent = label;
      btn.addEventListener("click", onClick);
      modalActions.append(btn);
    });
    modalActions.hidden = false;
  } else {
    modalActions.hidden = true;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
$$("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

$("#open-world").addEventListener("click", () => {
  $("#letter").scrollIntoView({ behavior: "smooth" });
  burstHearts(18);
});

// Memory gallery: pick photos from files (click, button, batch picker, or drag & drop).
const photoUrls = new Map();
const clearMediaBtn = $("#clear-media-btn");

function updateResetVisibility() {
  clearMediaBtn.hidden = photoUrls.size === 0 && !selectedAudioUrl;
}

function applyPhotoToSlot(slotIndex, blobOrFile) {
  const card = document.querySelector(`.memory-card[data-slot="${slotIndex}"]`);
  if (!card || !blobOrFile) return;

  const previousUrl = photoUrls.get(slotIndex);
  if (previousUrl) URL.revokeObjectURL(previousUrl);

  const objectUrl = URL.createObjectURL(blobOrFile);
  photoUrls.set(slotIndex, objectUrl);

  const img = card.querySelector(".memory-img");
  const placeholder = card.querySelector(".photo-placeholder");
  const changeBtn = card.querySelector(".photo-change-btn");

  img.src = objectUrl;
  img.hidden = false;
  placeholder.hidden = true;
  changeBtn.textContent = "Change photo";
  updateResetVisibility();
}

function resetPhotoSlot(slotIndex) {
  const card = document.querySelector(`.memory-card[data-slot="${slotIndex}"]`);
  if (!card) return;
  const previousUrl = photoUrls.get(slotIndex);
  if (previousUrl) URL.revokeObjectURL(previousUrl);
  photoUrls.delete(slotIndex);

  const img = card.querySelector(".memory-img");
  const placeholder = card.querySelector(".photo-placeholder");
  const changeBtn = card.querySelector(".photo-change-btn");

  img.removeAttribute("src");
  img.hidden = true;
  placeholder.hidden = false;
  changeBtn.textContent = "Select photo";
}

async function setPhotoForSlot(slotIndex, file) {
  if (!file || !file.type.startsWith("image/")) return;
  applyPhotoToSlot(slotIndex, file);
  await MediaStore.save(`photo-${slotIndex}`, file);
}

$$(".memory-card").forEach(card => {
  const slotIndex = Number(card.dataset.slot);
  const frame = card.querySelector(".memory-frame");
  const openBtn = card.querySelector(".memory-open");
  const changeBtn = card.querySelector(".photo-change-btn");
  const fileInput = card.querySelector(".photo-file-input");

  changeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    fileInput.click();
  });

  openBtn.addEventListener("click", () => {
    const currentUrl = photoUrls.get(slotIndex);
    if (!currentUrl) {
      fileInput.click();
      return;
    }
    openModal("A little memory ♡", card.dataset.memory, "A MOMENT TO KEEP", {
      imageUrl: currentUrl,
      actions: [{
        label: "Change this photo",
        onClick: () => {
          closeModal();
          fileInput.click();
        }
      }]
    });
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (file) setPhotoForSlot(slotIndex, file);
    fileInput.value = "";
  });

  frame.addEventListener("dragover", (e) => {
    e.preventDefault();
    frame.classList.add("drag-over");
  });
  frame.addEventListener("dragleave", () => frame.classList.remove("drag-over"));
  frame.addEventListener("drop", (e) => {
    e.preventDefault();
    frame.classList.remove("drag-over");
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) setPhotoForSlot(slotIndex, file);
  });
});

$("#batch-photo-btn").addEventListener("click", () => $("#batch-photo-input").click());
$("#batch-photo-input").addEventListener("change", async (e) => {
  const files = [...(e.target.files || [])].filter(f => f.type.startsWith("image/")).slice(0, 3);
  for (let i = 0; i < files.length; i++) {
    await setPhotoForSlot(i, files[i]);
  }
  e.target.value = "";
});

// Reasons rotate without repeating until the full list has been shown.
let reasonOrder = [], reasonIndex = 0;
function shuffleReasons() {
  reasonOrder = CONFIG.reasons.map((_, i) => i).sort(() => Math.random() - .5);
  reasonIndex = 0;
}
function showReason() {
  if (!reasonOrder.length || reasonIndex >= reasonOrder.length) shuffleReasons();
  $("#reason-display").textContent = CONFIG.reasons[reasonOrder[reasonIndex]];
  $("#reason-number").textContent = String(reasonIndex + 1).padStart(2, "0");
  $("#reason-total").textContent = String(CONFIG.reasons.length).padStart(2, "0");
  reasonIndex++;
}
shuffleReasons();
showReason();
$("#reason-button").addEventListener("click", showReason);

// Open-when letters.
$$("[data-note]").forEach(button => button.addEventListener("click", () => {
  const note = CONFIG.notes[button.dataset.note];
  if (note) openModal(note.title, note.text, "OPEN WHEN YOU NEED IT");
}));

// Couple quiz. Edit the questions and answer indexes in CONFIG.quiz.
let quizIndex = 0, quizScore = 0, answered = false;
function renderQuiz() {
  const item = CONFIG.quiz[quizIndex];
  $("#quiz-progress").textContent = `QUESTION ${String(quizIndex + 1).padStart(2, "0")} / ${String(CONFIG.quiz.length).padStart(2, "0")}`;
  $("#quiz-question").textContent = item.q;
  $("#quiz-options").replaceChildren();
  $("#quiz-feedback").textContent = "";
  $("#quiz-next").hidden = true;
  answered = false;
  item.options.forEach((label, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = label;
    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const correct = index === item.answer;
      if (correct) quizScore++;
      [...$("#quiz-options").children].forEach((option, i) => {
        option.disabled = true;
        if (i === item.answer) option.classList.add("correct");
        else if (i === index) option.classList.add("wrong");
      });
      $("#quiz-feedback").textContent = correct ? item.feedback : `Aww, not this one — ${item.feedback}`;
      $("#quiz-next").textContent = quizIndex === CONFIG.quiz.length - 1 ? "See your result ♡" : "Next question →";
      $("#quiz-next").hidden = false;
    });
    $("#quiz-options").append(button);
  });
}
renderQuiz();
$("#quiz-next").addEventListener("click", () => {
  quizIndex++;
  if (quizIndex < CONFIG.quiz.length) renderQuiz();
  else {
    $("#quiz-area").hidden = true;
    $("#quiz-result").hidden = false;
    $("#quiz-result-text").textContent = `You got ${quizScore} out of ${CONFIG.quiz.length}. But no score could measure how much you mean to me. ♡`;
    burstHearts(20);
  }
});
$("#quiz-restart").addEventListener("click", () => {
  quizIndex = 0; quizScore = 0;
  $("#quiz-area").hidden = false; $("#quiz-result").hidden = true;
  renderQuiz();
});

$$("[data-gift]").forEach(button => button.addEventListener("click", () => {
  const key = button.dataset.gift;
  const gift = CONFIG.gifts[key];
  const actions = key === "playlist"
    ? [{
        label: "Choose audio from files ♫",
        onClick: () => {
          closeModal();
          $("#audio-file-input").click();
        }
      }]
    : [];
  openModal(gift.title, gift.text, "YOU UNWRAPPED A GIFT", { actions });
  burstHearts(8);
}));

// Cake: tap each candle to blow it out.
let candlesOut = 0;
$$(".candle").forEach(candle => candle.addEventListener("click", () => {
  if (!candle.classList.contains("lit")) return;
  candle.classList.remove("lit"); candlesOut++;
  if (candlesOut === $$(".candle").length) {
    $("#cake-hint").textContent = "Wish made? May this year bring you the loveliest things. Happy Birthday, Riddhu! ♡";
    $("#relight").hidden = false; burstHearts(32);
  } else {
    $("#cake-hint").textContent = `${$$(".candle.lit").length} candle${$$(".candle.lit").length === 1 ? "" : "s"} left. Make that wish!`;
  }
}));
$("#relight").addEventListener("click", () => {
  candlesOut = 0;
  $$(".candle").forEach(c => c.classList.add("lit"));
  $("#cake-hint").textContent = "Tap each candle to blow it out and make your wish.";
  $("#relight").hidden = true;
});

// Starfield and wish.
for (let i = 0; i < 100; i++) {
  const star = document.createElement("span");
  star.className = "star";
  const size = Math.random() * 2.4 + .7;
  star.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-delay:${Math.random() * 3}s;animation-duration:${1.5 + Math.random() * 3}s`;
  $("#starfield").append(star);
}
const wishes = [
  "May your heart feel safe, seen, and loved. ♡",
  "May the things you dream about find their way to you. ✨",
  "May this year surprise you in the loveliest ways. 🌙",
  "May you always remember how special you are. ♥"
];
$("#wish-button").addEventListener("click", () => {
  $("#wish-response").textContent = wishes[Math.floor(Math.random() * wishes.length)];
  burstHearts(12);
});

// Birthday countdown. Set CONFIG.birthday or use the date picker.
const dateInput = $("#birthday-date");
if (CONFIG.birthday) dateInput.value = CONFIG.birthday;
function getNextBirthday() {
  if (!dateInput.value) return null;
  const [, m, d] = dateInput.value.split("-").map(Number);
  const now = new Date();
  let target = new Date(now.getFullYear(), m - 1, d, 0, 0, 0);
  if (target <= now) target = new Date(now.getFullYear() + 1, m - 1, d, 0, 0, 0);
  return target;
}
function updateCountdown() {
  const target = getNextBirthday();
  if (!target) {
    $("#countdown").innerHTML = "<div><strong>♡</strong><span>SET YOUR DATE</span></div>";
    return;
  }
  let remaining = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
  const mins = Math.floor(remaining / 60000); remaining %= 60000;
  const secs = Math.floor(remaining / 1000);
  $("#countdown").innerHTML = `<div><strong>${days}</strong><span>DAYS</span></div><div><strong>${hours}</strong><span>HOURS</span></div><div><strong>${mins}</strong><span>MINS</span></div><div><strong>${secs}</strong><span>SECS</span></div>`;
}
dateInput.addEventListener("change", updateCountdown);
updateCountdown();
setInterval(updateCountdown, 1000);
$("#wish-button").addEventListener("dblclick", () => openModal("A wish just for you", "The universe has received your wish, Riddhu. Keep believing in beautiful things. ♡"));

// Finale.
$("#final-reveal").addEventListener("click", () => {
  $("#final-message").hidden = false;
  $("#final-message").scrollIntoView({ behavior: "smooth", block: "center" });
  $("#final-reveal").textContent = "Surprise opened ♡";
  $("#final-reveal").disabled = true;
  burstHearts(55);
});

// Gentle scroll reveals.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  $$(".reveal").forEach(el => observer.observe(el));
} else $$(".reveal").forEach(el => el.classList.add("visible"));

// Floating hearts are short-lived and decorative.
function burstHearts(count = 12) {
  const layer = $("#heart-rain");
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "rain-heart";
    heart.textContent = Math.random() > .25 ? "♡" : "✦";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${10 + Math.random() * 20}px`;
    heart.style.animationDuration = `${3 + Math.random() * 3}s`;
    heart.style.animationDelay = `${Math.random() * .8}s`;
    layer.append(heart);
    setTimeout(() => heart.remove(), 7000);
  }
}

// Music player supporting both CONFIG.songUrl and local audio files chosen from disk.
let audio = null;
let musicPlaying = false;
let selectedAudioUrl = "";
let selectedAudioName = "";

function updateMusicUi() {
  const shortName = selectedAudioName
    ? selectedAudioName.replace(/\.[^/.]+$/, "")
    : "our song";
  $("#music-label").textContent = musicPlaying
    ? `Pause ${shortName}`
    : (selectedAudioName ? `Play ${shortName}` : "Play our song");
  $("#music-toggle").setAttribute("aria-pressed", String(musicPlaying));
  $("#music-picker").textContent = selectedAudioName ? "Change audio" : "Choose audio";
  updateResetVisibility();
}

function loadAudioSource(src, name = "", autoplay = false) {
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
  audio = new Audio(src);
  audio.loop = true;
  audio.volume = .55;
  musicPlaying = false;
  selectedAudioName = name;

  if (autoplay) {
    audio.play().then(() => {
      musicPlaying = true;
      updateMusicUi();
    }).catch(() => {
      updateMusicUi();
    });
  } else {
    updateMusicUi();
  }
}

$("#music-picker").addEventListener("click", () => $("#audio-file-input").click());

$("#audio-file-input").addEventListener("change", async (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (selectedAudioUrl) URL.revokeObjectURL(selectedAudioUrl);
  selectedAudioUrl = URL.createObjectURL(file);
  loadAudioSource(selectedAudioUrl, file.name, true);
  await MediaStore.save("audio", { blob: file, name: file.name });
  e.target.value = "";
});

$("#music-toggle").addEventListener("click", async () => {
  const activeSrc = selectedAudioUrl || CONFIG.songUrl;
  if (!activeSrc) {
    openModal(
      "Add your song ♫",
      "Pick an audio file (MP3, WAV, M4A, OGG) directly from your device, or paste a direct audio URL under CONFIG.songUrl in script.js.",
      "A NOTE ABOUT MUSIC",
      {
        actions: [{
          label: "Choose audio from files ♫",
          onClick: () => {
            closeModal();
            $("#audio-file-input").click();
          }
        }]
      }
    );
    return;
  }
  try {
    if (!audio) loadAudioSource(activeSrc, selectedAudioName, false);
    if (musicPlaying) {
      audio.pause();
      musicPlaying = false;
    } else {
      await audio.play();
      musicPlaying = true;
    }
    updateMusicUi();
  } catch {
    openModal("Couldn't play the song", "Check that the selected audio file is supported or that CONFIG.songUrl points directly to an audio file.", "MUSIC PLAYER");
  }
});

clearMediaBtn.addEventListener("click", async () => {
  [0, 1, 2].forEach(resetPhotoSlot);
  if (audio) {
    audio.pause();
    audio = null;
  }
  if (selectedAudioUrl) {
    URL.revokeObjectURL(selectedAudioUrl);
    selectedAudioUrl = "";
  }
  selectedAudioName = "";
  musicPlaying = false;
  await MediaStore.clearAll();
  updateMusicUi();
});

// Restore previously chosen photos and audio file from IndexedDB on load.
(async function restoreSavedMedia() {
  for (let i = 0; i < 3; i++) {
    const savedPhoto = await MediaStore.load(`photo-${i}`);
    if (savedPhoto) applyPhotoToSlot(i, savedPhoto);
  }
  const savedAudio = await MediaStore.load("audio");
  if (savedAudio && savedAudio.blob) {
    selectedAudioUrl = URL.createObjectURL(savedAudio.blob);
    loadAudioSource(selectedAudioUrl, savedAudio.name || "our song", false);
  } else {
    updateMusicUi();
  }
})();
