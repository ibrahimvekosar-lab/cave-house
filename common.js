// ─── Cave House — Ortak Modül ───────────────────────────────────────
// KEY_ROOMS, Firebase config, ensureDb(), WhatsApp ve yardımcı fonksiyonlar.
// Tüm HTML dosyaları bu modülü kullanır.

const KEY_ROOMS = ["301", "302", "303", "304", "305", "401", "402"];

const ADMIN_TARGET = { phone: "905384469999", apikey: "1834849" };
const ALL_TARGETS = [
  { phone: "905384469999", apikey: "1834849" },
  { phone: "905337698379", apikey: "5181084" }
];

function isKeyRoom(roomNo) {
  if (!roomNo) return false;
  const cleaned = String(roomNo).replace(/[^0-9]/g, "");
  return KEY_ROOMS.includes(cleaned);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error("Failed to load: " + src));
    document.head.appendChild(s);
  });
}

let db = null;

async function ensureDb() {
  if (db) return db;
  const host = ["www", "gstatic", "com"].join(".");
  const base = "https://" + host + "/firebasejs/10.12.2/";
  if (!window.firebase) {
    await loadScript(base + "firebase-app-compat.js");
    await loadScript(base + "firebase-firestore-compat.js");
  }
  if (!firebase.apps.length) {
    firebase.initializeApp({
      apiKey: "AIzaSyAfqi6LAgnljjlEMnOHRry3rh4ecE2DODw",
      authDomain: "cave-house-room-assistance." + ["firebaseapp", "com"].join("."),
      projectId: "cave-house-room-assistance",
      storageBucket: "cave-house-room-assistance." + ["firebasestorage", "app"].join("."),
      messagingSenderId: "523132055092",
      appId: "1:523132055092:web:6ea4191833d8d2d8aca461"
    });
  }
  db = firebase.firestore();
  return db;
}

function isCheckoutExpired(checkoutDateStr) {
  if (!checkoutDateStr) return false;
  const expiryTime = new Date(checkoutDateStr + "T12:00:00").getTime();
  return Date.now() > expiryTime;
}

function sendWhatsApp(targets, text) {
  const encodedMsg = encodeURIComponent(text);
  const container = document.getElementById("waTriggers");
  if (!container) return;
  container.innerHTML = "";
  targets.forEach(target => {
    const apiBase = ["https:/", "api.callmebot.com", "whatsapp.php"].join("/");
    const url = apiBase + "?phone=" + target.phone + "&text=" + encodedMsg + "&apikey=" + target.apikey;
    const iframe = document.createElement("iframe");
    iframe.src = url;
    container.appendChild(iframe);
  });
}

function getBaseUrl() {
  return window.location.href.substring(0, window.location.href.lastIndexOf("/") + 1);
}

// ─── XSS Koruması ──────────────────────────────────────────────────
function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ─── Toast (ortak) ──────────────────────────────────────────────────
function showToast(message, type) {
  type = type || 'success';
  var toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(function() {
    toast.classList.add('show');
  });
  setTimeout(function() {
    toast.classList.remove('show');
    setTimeout(function() {
      toast.remove();
    }, 300);
  }, 2500);
}

// ─── Lucide ikon render (sayfa yüklendiğinde) ──────────────────────
window.addEventListener('load', function() {
  if (window.lucide) {
    lucide.createIcons();
  }
});
