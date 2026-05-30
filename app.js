/* ═══════════════════════════════════════════════
   WEDDING INVITATION — app.js
   Multi-language: UZ | RU | EN
   ═══════════════════════════════════════════════ */

'use strict';

// ───────────────────────────────────────────────
// TRANSLATIONS
// ───────────────────────────────────────────────
// ───────────────────────────────────────────────
// TELEGRAM CONFIG (Fill these to enable RSVP)
// ───────────────────────────────────────────────
const TELEGRAM_BOT_TOKEN = '7027657121:AAGIwsGvG316xMZ3kmGrLRGmnrfylw8evtM'; // e.g. '123456789:ABCDEF...'
const TELEGRAM_CHAT_ID = '-1001894592258';    // e.g. '-100123456789'

const translations = {
  uz: {
    page_title: "To'y Taklifi — Javlonbek & Mashxuraxon",

    // Hero
    hero_pre: "Siz hurmatli mehmonimizga aylanting",
    hero_time: "Soat 19:00 da",
    cd_days: "Kun",
    cd_hours: "Soat",
    cd_mins: "Daqiqa",
    cd_secs: "Soniya",
    hero_cta: "Tasdiqlash",

    // Invitation
    inv_badge: "Taklif",
    inv_title: "Aziz mehmon",
    inv_text: `Biz — Javlonbek va Mashxuraxon — hayotimizning eng muhim kunida
siz bilan birga bo'lishi uchun sizni to'yimizga taklif qilishdan
cheksiz xursandmiz. Bu kecha sizning mehribonligingiz va
sevgingiz bilan yanada yorqin bo'ladi.`,
    inv_signature: "Muhabbat bilan, Javlonbek & Mashxuraxon",

    // Location
    loc_badge: "Manzil",
    loc_title: "To'y joyi",
    loc_address: "Toshkent sh., Yunusobod tumani",
    loc_map_btn: "Yandex Maps da ochish",

    // Schedule
    sch_badge: "Dastur",
    sch_title: "Kun tartibi",
    sch_gather: "Mehmonlarni kutib olish",
    sch_gather_desc: "Barcha mehmonlar zaldagi o'rinlarini egallaydi",
    sch_ceremony: "To'y marosimi",
    sch_ceremony_desc: "Nikoh marosimi boshlanadi",
    sch_dinner: "Ziyofat dasturxoni",
    sch_dinner_desc: "Bayramona ziyofat va qo'shiqlar",
    sch_photo: "Foto session",
    sch_photo_desc: "Yadgorlik suratlar, sayil",

    // Gallery
    gal_badge: "Xotiralar",
    gal_title: "Bizning lahzalar",
    gal_note: "Foto va videolar to'ydan so'ng bu yerda bo'ladi",

    // Info
    info_badge: "Ma'lumot",
    info_title: "Qo'shimcha",
    info_dress_title: "Kiyim kodi",
    info_dress_desc: "Rasmiy yoki yarim rasmiy kiyim. Yorqin va klassik ranglar tavsiya etiladi.",
    info_contact_title: "Aloqa",
    info_contact_desc: "Savollar uchun murojaat qiling",
    info_msg_title: "Xabar yuborish",
    info_note_title: "Eslatma",
    info_note_desc: "Iltimos, tashrif buyurishingizni oldindan tasdiqlang. Sizning farovonligingiz uchun qoida va talablarga rioya qilishingizni so'raymiz.",

    // RSVP
    rsvp_badge: "RSVP",
    rsvp_title: "Tasdiqlash",
    rsvp_subtitle: "Iltimos, kelishingizni tasdiqlang",
    rsvp_name_label: "Ismingiz",
    rsvp_name_placeholder: "Ism Familiya",
    rsvp_phone_label: "Telefon",
    rsvp_phone_placeholder: "+998 __ ___ __ __",
    rsvp_guests_label: "Necha kishi kelasiz?",
    rsvp_guests_placeholder: "Masalan: 2",
    rsvp_submit: "Yuborish",
    rsvp_success: "Tasdiqlash qabul qilindi. Sizi kutib qolamiz!",

    // Footer
    footer_made: "Sevgi bilan yaratildi ♡",
  },

  ru: {
    page_title: "Свадебное Приглашение — Javlonbek & Mashxuraxon",

    // Hero
    hero_pre: "Мы рады видеть Вас нашим дорогим гостем",
    hero_time: "В 19:00",
    cd_days: "Дней",  
    cd_hours: "Часов",
    cd_mins: "Минут",
    cd_secs: "Секунд",
    hero_cta: "Подтвердить",

    // Invitation
    inv_badge: "Приглашение",
    inv_title: "Дорогой гость",
    inv_text: `Мы — Javlonbek & Mashxuraxon — с огромной радостью приглашаем Вас
разделить с нами самый важный день нашей жизни.
Ваше присутствие сделает этот вечер ещё ярче,
наполнив его теплом и любовью.`,
    inv_signature: "С любовью, Javlonbek & Mashxuraxon",

    // Location
    loc_badge: "Адрес",
    loc_title: "Место проведения",
    loc_address: "г. Ташкент, Юнусабадский район",
    loc_map_btn: "Открыть в Yandex Maps",

    // Schedule
    sch_badge: "Программа",
    sch_title: "Расписание дня",
    sch_gather: "Встреча гостей",
    sch_gather_desc: "Гости занимают свои места в зале",
    sch_ceremony: "Свадебная церемония",
    sch_ceremony_desc: "Начало торжественной церемонии бракосочетания",
    sch_dinner: "Праздничный банкет",
    sch_dinner_desc: "Торжественный ужин и музыкальная программа",
    sch_photo: "Фотосессия",
    sch_photo_desc: "Памятные фотографии и прогулка",

    // Gallery
    gal_badge: "Воспоминания",
    gal_title: "Наши моменты",
    gal_note: "Фото и видео появятся здесь после свадьбы",

    // Info
    info_badge: "Информация",
    info_title: "Дополнительно",
    info_dress_title: "Дресс-код",
    info_dress_desc: "Официальный или полуофициальный стиль. Рекомендуются светлые и классические оттенки.",
    info_contact_title: "Контакт",
    info_contact_desc: "Обращайтесь по вопросам",
    info_msg_title: "Написать нам",
    info_note_title: "Примечание",
    info_note_desc: "Пожалуйста, подтвердите своё присутствие заранее. Просим соблюдать установленный регламент и рекомендации.",

    // RSVP
    rsvp_badge: "RSVP",
    rsvp_title: "Подтверждение",
    rsvp_subtitle: "Пожалуйста, подтвердите своё присутствие",
    rsvp_name_label: "Ваше имя",
    rsvp_name_placeholder: "Имя Фамилия",
    rsvp_phone_label: "Телефон",
    rsvp_phone_placeholder: "+998 __ ___ __ __",
    rsvp_guests_label: "Сколько человек придёт?",
    rsvp_guests_placeholder: "Например: 2",
    rsvp_submit: "Отправить",
    rsvp_success: "Подтверждение получено. Ждём Вас!",

    // Footer
    footer_made: "Создано с любовью ♡",
  },

  en: {
    page_title: "Wedding Invitation — Javlonbek & Mashxuraxon",

    // Hero
    hero_pre: "We joyfully invite you as our honored guest",
    hero_time: "At 7:00 PM",
    cd_days: "Days",
    cd_hours: "Hours",
    cd_mins: "Minutes",
    cd_secs: "Seconds",
    hero_cta: "RSVP",

    // Invitation
    inv_badge: "Invitation",
    inv_title: "Dear Guest",
    inv_text: `We — Javlonbek and Mashxuraxon — are overjoyed to invite you
to celebrate the most important day of our lives with us.
Your presence will make this evening even more radiant,
filling it with warmth and love.`,
    inv_signature: "With love, Javlonbek & Mashxuraxon",

    // Location
    loc_badge: "Location",
    loc_title: "Venue",
    loc_address: "Tashkent, Yunusabad District",
    loc_map_btn: "Open in Yandex Maps",

    // Schedule
    sch_badge: "Program",
    sch_title: "Day Schedule",
    sch_gather: "Guest Reception",
    sch_gather_desc: "Guests are welcomed and seated in the hall",
    sch_ceremony: "Wedding Ceremony",
    sch_ceremony_desc: "The wedding ceremony begins",
    sch_dinner: "Celebration Dinner",
    sch_dinner_desc: "Festive dinner and musical entertainment",
    sch_photo: "Photo Session",
    sch_photo_desc: "Memorable photographs and a garden stroll",

    // Gallery
    gal_badge: "Memories",
    gal_title: "Our Moments",
    gal_note: "Photos and videos will appear here after the wedding",

    // Info
    info_badge: "Info",
    info_title: "Additional Details",
    info_dress_title: "Dress Code",
    info_dress_desc: "Formal or semi-formal attire. Light and classic tones are recommended.",
    info_contact_title: "Contact",
    info_contact_desc: "Feel free to reach out with any questions",
    info_msg_title: "Message Us",
    info_note_title: "Note",
    info_note_desc: "Please confirm your attendance in advance. We kindly ask you to follow the event guidelines and recommendations.",

    // RSVP
    rsvp_badge: "RSVP",
    rsvp_title: "Confirm Attendance",
    rsvp_subtitle: "Kindly confirm your attendance",
    rsvp_name_label: "Your Name",
    rsvp_name_placeholder: "First Last Name",
    rsvp_phone_label: "Phone",
    rsvp_phone_placeholder: "+998 __ ___ __ __",
    rsvp_guests_label: "How many guests?",
    rsvp_guests_placeholder: "e.g. 2",
    rsvp_submit: "Submit",
    rsvp_success: "Your RSVP has been received. We look forward to seeing you!",

    // Footer
    footer_made: "Made with love ♡",
  }
};

// ───────────────────────────────────────────────
// LANGUAGE SWITCHER
// ───────────────────────────────────────────────
let currentLang = 'uz';

function setLang(lang) {
  currentLang = lang;

  // Update active button
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById('btn-' + lang).classList.add('active');

  // Update html lang attribute
  document.documentElement.lang = lang;

  // Update page title
  document.getElementById('page-title').textContent = translations[lang].page_title;
  document.title = translations[lang].page_title;

  // Update all elements with data-key attribute
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  // Update placeholder attributes
  document.querySelectorAll('[data-key-placeholder]').forEach(el => {
    const key = el.getAttribute('data-key-placeholder');
    if (translations[lang][key] !== undefined) {
      el.placeholder = translations[lang][key];
    }
  });

  // Save preference
  try { localStorage.setItem('taklifnoma-lang', lang); } catch(e) {}

  // Subtle flash animation
  document.body.style.transition = 'opacity 0.15s ease';
}

// Load saved language preference
function initLang() {
  let savedLang = 'ru';
  try { savedLang = localStorage.getItem('taklifnoma-lang') || 'ru'; } catch(e) {}
  if (translations[savedLang]) {
    setLang(savedLang);
  }
}

// ───────────────────────────────────────────────
// COUNTDOWN TIMER
// ───────────────────────────────────────────────
const WEDDING_DATE = new Date('2026-06-26T19:00:00');

function updateCountdown() {
  const now = new Date();
  const diff = WEDDING_DATE - now;

  if (diff <= 0) {
    document.getElementById('cd-days').textContent = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-mins').textContent = '00';
    document.getElementById('cd-secs').textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}

// ───────────────────────────────────────────────
// NAVBAR SCROLL EFFECT
// ───────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ───────────────────────────────────────────────
// SCROLL REVEAL
// ───────────────────────────────────────────────
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  reveals.forEach(el => observer.observe(el));
}

// ───────────────────────────────────────────────
// MUSIC PLAYER  (Web Audio API piano + <audio> fallback)
// ───────────────────────────────────────────────

let isPlaying = false;
let audioCtx = null;
let masterGain = null;
let reverbNode = null;
let pianoScheduler = null;
const audioEl = document.getElementById('bg-music');
const USE_AUDIO_FILE = true;

// ── Piano melody: Gymnopedie / Interstellar style
// Notes encoded as [semitone offset from C4, duration in beats, delay in beats]
// C4 = MIDI 60. Tempo = 54 BPM (slow, romantic)
const BPM = 76;
const BEAT = 60 / BPM;

// Original minimalist piano piece inspired by contemporary neo-classical style
const MELODY = [
  [16, 1.5, 0],
  [14, 1.5, 1.5],
  [12, 1.5, 3],
  [9,  1.5, 4.5],

  [11, 3,   6],

  [12, 1.5, 9],
  [14, 1.5, 10.5],

  [16, 1.5, 12],
  [19, 1.5, 13.5],
  [16, 3,   15],

  [14, 1.5, 18],
  [12, 1.5, 19.5],
  [11, 3,   21],
];

const BASS = [
  [-15, 1, 0],
  [-8,  1, 1],
  [-3,  1, 2],
  [-8,  1, 3],
  [-15, 1, 4],
  [-3,  1, 5],

  [-17, 1, 6],
  [-10, 1, 7],
  [-5,  1, 8],
  [-10, 1, 9],
  [-17, 1, 10],
  [-5,  1, 11],

  [-12, 1, 12],
  [-5,  1, 13],
  [0,   1, 14],
  [-5,  1, 15],
  [-12, 1, 16],
  [0,   1, 17],

  [-15, 1, 18],
  [-8,  1, 19],
  [-3,  1, 20],
  [-8,  1, 21],
  [-15, 1, 22],
  [-3,  1, 23],
];

const TOTAL_BEATS = 24;
const LOOP_DURATION = TOTAL_BEATS * BEAT;

// Build reverb impulse response
function buildReverb(ctx) {
  const rate = ctx.sampleRate;
  const len = rate * 4.5; // 4.5 second reverb tail
  const buf = ctx.createBuffer(2, len, rate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    }
  }
  const conv = ctx.createConvolver();
  conv.buffer = buf;
  return conv;
}

// Play a single piano-like note
function playNote(ctx, semitone, startTime, duration, volume = 0.18) {
  const freq = 261.63 * Math.pow(2, semitone / 12); // C4 = 261.63 Hz

  // Oscillator blend (piano = sine + triangle)
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'triangle';
  osc2.type = 'sine';
  osc1.frequency.value = freq;
  osc2.frequency.value = freq * 2.002; // slight detuning for warmth

  // ADSR envelope
  const env = ctx.createGain();
  env.gain.setValueAtTime(0, startTime);
  env.gain.linearRampToValueAtTime(volume, startTime + 0.02);       // attack
  env.gain.exponentialRampToValueAtTime(volume * 0.6, startTime + 0.1); // decay
  env.gain.setValueAtTime(volume * 0.6, startTime + duration - 0.15);   // sustain
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.4); // release

  // Gain blend between oscillators
  const g1 = ctx.createGain(); g1.gain.value = 0.7;
  const g2 = ctx.createGain(); g2.gain.value = 0.3;

  osc1.connect(g1); g1.connect(env);
  osc2.connect(g2); g2.connect(env);
  env.connect(reverbNode);
  env.connect(masterGain);

  osc1.start(startTime);
  osc2.start(startTime);
  osc1.stop(startTime + duration + 0.5);
  osc2.stop(startTime + duration + 0.5);
}

// Schedule one full loop of the melody
function scheduleLoop(startTime) {
  MELODY.forEach(([semi, dur, delay]) => {
    const vol = delay >= 24 ? 0.30 : delay >= 16 ? 0.23 : 0.18;
    playNote(audioCtx, semi, startTime + delay * BEAT, dur * BEAT, vol);
  });
  BASS.forEach(([semi, dur, delay]) => {
    const vol = delay >= 24 ? 0.11 : delay >= 16 ? 0.09 : 0.07;
    playNote(audioCtx, semi, startTime + delay * BEAT, dur * BEAT, vol);
  });
}

// Start the piano engine
function startPiano() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.4; // volume = 0.4 as requested

    reverbNode = buildReverb(audioCtx);
    reverbNode.connect(masterGain);
    masterGain.connect(audioCtx.destination);
  }

  if (audioCtx.state === 'suspended') audioCtx.resume();

  const now = audioCtx.currentTime;
  scheduleLoop(now);
  scheduleLoop(now + LOOP_DURATION);
  scheduleLoop(now + LOOP_DURATION * 2);

  // Keep scheduling loops ahead
  pianoScheduler = setInterval(() => {
    if (!isPlaying) return;
    const t = audioCtx.currentTime;
    // Schedule 2 loops ahead
    const nextStart = Math.ceil((t - now) / LOOP_DURATION) * LOOP_DURATION + now + LOOP_DURATION;
    scheduleLoop(nextStart);
  }, LOOP_DURATION * 1000 * 0.9);
}

function stopPiano() {
  if (pianoScheduler) clearInterval(pianoScheduler);
  if (masterGain) {
    masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.5);
    setTimeout(() => {
      if (audioCtx) {
        audioCtx.suspend();
        // Rebuild gain on next play
        masterGain.gain.value = 0.4;
      }
    }, 800);
  }
}

function toggleMusic() {
  const icon = document.getElementById('music-icon');
  const wave = document.getElementById('musicWave');
  const btn  = document.getElementById('music-btn');

  if (USE_AUDIO_FILE) {
    if (isPlaying) {
      audioEl.pause();
      isPlaying = false;
    } else {
      audioEl.volume = 0.5;
      audioEl.play().then(() => { isPlaying = true; updateMusicUI(true); }).catch(console.warn);
      return;
    }
  } else {
    // ── Web Audio API piano synthesizer
    if (isPlaying) {
      stopPiano();
      isPlaying = false;
    } else {
      startPiano();
      isPlaying = true;
    }
  }

  updateMusicUI(isPlaying);
}

function updateMusicUI(playing) {
  const icon = document.getElementById('music-icon');
  const wave = document.getElementById('musicWave');
  const btn  = document.getElementById('music-btn');

  if (playing) {
    icon.classList.add('hidden');
    wave.classList.add('active');
    btn.style.background = 'linear-gradient(135deg, #c9a96e, #a07842)';
    btn.title = 'Pause music';
  } else {
    icon.classList.remove('hidden');
    wave.classList.remove('active');
    btn.style.background = '#c9a96e';
    btn.title = 'Play music';
  }
}

// ───────────────────────────────────────────────
// RSVP FORM
// ───────────────────────────────────────────────
async function submitRSVP(event) {
  event.preventDefault();

  const form = document.getElementById('rsvp-form');
  const success = document.getElementById('rsvp-success');
  const successText = success.querySelector('[data-key]');
  const lang = currentLang;

  const name = document.getElementById('rsvp-name').value.trim();
  const phone = document.getElementById('rsvp-phone').value.trim();
  const guests = document.getElementById('rsvp-guests').value.trim();

  if (successText) {
    successText.textContent = translations[lang].rsvp_success;
  }

  // Telegram Send
  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    try {
      const message = `🎊 *Новый гость подтвердил участие*\n\n👤 *Имя:* ${name}\n📞 *Телефон:* ${phone}\n👥 *Количество гостей:* ${guests} чел.`;
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'Markdown'
        })
      });
    } catch (err) {
      console.error('Telegram error:', err);
    }
  }

  // Animate form out
  form.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  form.style.opacity = '0';
  form.style.transform = 'translateY(-20px)';

  setTimeout(() => {
    form.style.display = 'none';
    success.classList.add('visible');
  }, 400);
}

// ───────────────────────────────────────────────
// SMOOTH SECTION LINKS
// ───────────────────────────────────────────────
function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ───────────────────────────────────────────────
// FLOATING PETALS ANIMATION
// ───────────────────────────────────────────────
function initPetals() {
  const hero = document.getElementById('hero');

  for (let i = 0; i < 8; i++) {
    createPetal(hero, i);
  }
}

function createPetal(container, index) {
  const petal = document.createElement('div');
  petal.style.cssText = `
    position: absolute;
    width: ${8 + Math.random() * 12}px;
    height: ${8 + Math.random() * 12}px;
    background: radial-gradient(circle, rgba(201,169,110,0.35) 0%, rgba(201,169,110,0.05) 100%);
    border-radius: 50% 0 50% 0;
    left: ${Math.random() * 100}%;
    top: -20px;
    pointer-events: none;
    z-index: 2;
    animation: petalFall ${6 + Math.random() * 8}s linear ${Math.random() * 8}s infinite;
    transform: rotate(${Math.random() * 360}deg);
  `;
  container.appendChild(petal);
}

// Inject petal keyframes
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes petalFall {
    0% { transform: translateY(0) rotate(0deg) translateX(0); opacity: 0; }
    10% { opacity: 1; }
    80% { opacity: 0.6; }
    100% {
      transform: translateY(100vh) rotate(720deg) translateX(${(Math.random() > 0.5 ? '' : '-')}${50 + Math.random() * 100}px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(styleEl);

// ───────────────────────────────────────────────
// ANIMATE HERO ELEMENTS ON LOAD
// ───────────────────────────────────────────────
function initHeroAnimations() {
  // Slight parallax on hero background on scroll
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const limit = window.innerHeight;
      if (scrolled < limit) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    }, { passive: true });
  }
}

// ───────────────────────────────────────────────
// INIT ON DOM READY
// ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLang();
  initNavbar();
  initScrollReveal();
  initSmoothLinks();
  initPetals();
  initHeroAnimations();

  // Start music — called on load or first gesture
  function startMusic() {
    if (isPlaying) return;
    if (USE_AUDIO_FILE) {
      audioEl.volume = 0.5;
      audioEl.play().then(() => {
        isPlaying = true;
        updateMusicUI(true);
        removeGestureListeners();
      }).catch(() => {});
    } else {
      startPiano();
      isPlaying = true;
      updateMusicUI(true);
      removeGestureListeners();
    }
  }

  // Listen to every possible first gesture so music starts instantly
  const GESTURE_EVENTS = ['click','touchstart','touchmove','scroll','keydown','mousemove','pointerdown'];

  function removeGestureListeners() {
    GESTURE_EVENTS.forEach(e => document.removeEventListener(e, onGesture));
  }

  function onGesture() { startMusic(); }

  // Try autoplay immediately (works on desktop without interaction)
  if (USE_AUDIO_FILE) {
    audioEl.volume = 0.5;
    audioEl.play().then(() => {
      isPlaying = true;
      updateMusicUI(true);
    }).catch(() => {
      // Blocked — wait for any gesture
      updateMusicUI(false);
      GESTURE_EVENTS.forEach(e => document.addEventListener(e, onGesture, { passive: true }));
    });
  } else {
    GESTURE_EVENTS.forEach(e => document.addEventListener(e, onGesture, { passive: true }));
  }

  // Start countdown timer
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Add ripple effect to buttons
  document.querySelectorAll('.map-btn, .submit-btn, .contact-btn, .hero-cta').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.3);
        transform: scale(0);
        animation: ripple 0.6s ease;
        left: ${e.clientX - rect.left - size/2}px;
        top: ${e.clientY - rect.top - size/2}px;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Ripple animation
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
  document.head.appendChild(rippleStyle);
});
