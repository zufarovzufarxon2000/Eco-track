// ══════════════════════════════════════════════
// DATA DEFINITIONS
// ══════════════════════════════════════════════

const TASKS = [
  {
    id: "t1",
    name: "Ko'chat ekdim (manzarali/mevali)",
    cat: "nature",
    catLabel: "Tabiat",
    xp: 50,
    co2: 2.5,
    tip: "Har bir daraxt yiliga ~22kg CO₂ yutadi",
  },
  {
    id: "t2",
    name: "Plastik idishlarni maxsus qutiga topshirdim",
    cat: "recycle",
    catLabel: "Qayta ishlash",
    xp: 15,
    co2: 0.45,
    tip: "Plastik qayta ishlash 70% energiya tejaydi",
  },
  {
    id: "t3",
    name: "Xonada ortiqcha chiroqlarni o'chirdim",
    cat: "energy",
    catLabel: "Energiya",
    xp: 10,
    co2: 0.2,
    tip: "LED chiroq 80% kamroq energiya sarflaydi",
  },
  {
    id: "t4",
    name: "Bugun shaxsiy mashinadan foydalanmadim",
    cat: "transport",
    catLabel: "Transport",
    xp: 30,
    co2: 0.9,
    tip: "Piyoda yurish eng ekologik usul",
  },
  {
    id: "t5",
    name: "Suv quvurini bekorga ochmadim",
    cat: "water",
    catLabel: "Suv",
    xp: 12,
    co2: 0.15,
    tip: "1 daqiqa kran ochiq = 6 litr suv isrof",
  },
  {
    id: "t6",
    name: "Go'sht iste'molini kamaytirdim",
    cat: "food",
    catLabel: "Ovqat",
    xp: 20,
    co2: 0.8,
    tip: "O'simlik asosli ovqat CO₂ni 50% kamaytiradi",
  },
  {
    id: "t7",
    name: "Qo'shni bog'ni suv bilan siqdim",
    cat: "nature",
    catLabel: "Tabiat",
    xp: 18,
    co2: 0.3,
    tip: "Bog'lar havoni tozalaydi va isitishni kamaytiradi",
  },
  {
    id: "t8",
    name: "Qog'oz o'rniga raqamli hujjatdan foydalandim",
    cat: "recycle",
    catLabel: "Qayta ishlash",
    xp: 8,
    co2: 0.1,
    tip: "1 kg qog'oz = 2.5 kg CO₂ emissiya",
  },
  {
    id: "t9",
    name: "Elektr transport yoki velosiped ishlatdim",
    cat: "transport",
    catLabel: "Transport",
    xp: 35,
    co2: 1.2,
    tip: "Velosiped nol emissiya bilan harakatlanadi",
  },
  {
    id: "t10",
    name: "Quyosh energiyasi haqida boshqalarga tushuntirdim",
    cat: "energy",
    catLabel: "Energiya",
    xp: 25,
    co2: 0.5,
    tip: "Bilimni tarqatish ham harakatdir",
  },
];

const LEVELS = [
  { n: 1, name: "Ko'chat", icon: "🌱", minXP: 0, maxXP: 100, color: "#059669" },
  {
    n: 2,
    name: "Bargcha",
    icon: "🍃",
    minXP: 100,
    maxXP: 250,
    color: "#0d9488",
  },
  {
    n: 3,
    name: "Daracha",
    icon: "🌿",
    minXP: 250,
    maxXP: 500,
    color: "#047857",
  },
  { n: 4, name: "Shox", icon: "🪵", minXP: 500, maxXP: 900, color: "#78716c" },
  {
    n: 5,
    name: "Daraxt",
    icon: "🌳",
    minXP: 900,
    maxXP: 1500,
    color: "#15803d",
  },
  {
    n: 6,
    name: "O'rmon",
    icon: "🌲",
    minXP: 1500,
    maxXP: 2500,
    color: "#166534",
  },
  {
    n: 7,
    name: "Ekolog",
    icon: "🦅",
    minXP: 2500,
    maxXP: 4000,
    color: "#1d4ed8",
  },
  {
    n: 8,
    name: "Qo'riqchi",
    icon: "🌍",
    minXP: 4000,
    maxXP: 6000,
    color: "#7c3aed",
  },
  {
    n: 9,
    name: "Ustoz",
    icon: "⭐",
    minXP: 6000,
    maxXP: 10000,
    color: "#b45309",
  },
  {
    n: 10,
    name: "Afsonaviy",
    icon: "🏆",
    minXP: 10000,
    maxXP: 99999,
    color: "#dc2626",
  },
];

const BADGES = [
  {
    id: "b_first",
    name: "Birinchi qadam",
    icon: "🥾",
    desc: "Birinchi vazifani bajarding",
    cond: (u) => u.tasks >= 1,
  },
  {
    id: "b_tree5",
    name: "5 ko'chat",
    icon: "🌳",
    desc: "5 ta o'simlik ekding",
    cond: (u) => u.treesPlanted >= 5,
  },
  {
    id: "b_co2_10",
    name: "10kg CO₂",
    icon: "🌡️",
    desc: "10 kg CO₂ tejash",
    cond: (u) => u.co2 >= 10,
    legendary: true,
  },
  {
    id: "b_streak7",
    name: "7 kunlik streak",
    icon: "🔥",
    desc: "7 kun ketma-ket faoliyat",
    cond: (u) => u.streak >= 7,
    legendary: true,
  },
  {
    id: "b_transport",
    name: "Transport qahramon",
    icon: "🚲",
    desc: "Mashinasiz 10 kun",
    cond: (u) => u.noCarDays >= 10,
  },
  {
    id: "b_recycle",
    name: "Qayta ishlash",
    icon: "♻️",
    desc: "20 marta qayta ishlash vazifasi",
    cond: (u) => u.recycleTasks >= 20,
  },
  {
    id: "b_xp500",
    name: "XP 500",
    icon: "⚡",
    desc: "500 XP yig'ib olding",
    cond: (u) => u.xp >= 500,
  },
  {
    id: "b_xp2000",
    name: "Mega eko",
    icon: "💎",
    desc: "2000 XP — afsonaviy sath",
    cond: (u) => u.xp >= 2000,
    legendary: true,
  },
  {
    id: "b_water",
    name: "Suv tejauvchi",
    icon: "💧",
    desc: "10 marta suv tejash vazifasi",
    cond: (u) => u.waterTasks >= 10,
  },
  {
    id: "b_social",
    name: "Jamoat aktivisti",
    icon: "📢",
    desc: "Bilim tarqatish vazifasini bajaring",
    cond: (u) => u.socialTasks >= 3,
  },
  {
    id: "b_level5",
    name: "5-darajaga erishdim",
    icon: "🌲",
    desc: "Daraja 5 — Daraxt",
    cond: (u) => getLevel(u.xp).n >= 5,
  },
  {
    id: "b_top3",
    name: "Top-3 reyting",
    icon: "🥉",
    desc: "Reyting jadvalida top-3 ga kirish",
    cond: (u) => u.rank <= 3,
    legendary: true,
  },
];

// ══════════════════════════════════════════════
// USER DB
// ══════════════════════════════════════════════
function initDB() {
  if (!localStorage.getItem("ym_db")) {
    const db = [
      {
        email: "ali@yashil.uz",
        pass: "1234",
        name: "Ali Valiyev",
        city: "Samarqand viloyati",
        avatar: "🌱",
        xp: 320,
        co2: 14.2,
        tasks: 7,
        treesPlanted: 3,
        noCarDays: 4,
        recycleTasks: 5,
        waterTasks: 2,
        socialTasks: 1,
        streak: 3,
        rank: 2,
        checkedTasks: [],
      },
      {
        email: "valijon@gmail.com",
        pass: "1234",
        name: "Valijon Rahimov",
        city: "Toshkent shahri",
        avatar: "👨‍💻",
        xp: 180,
        co2: 7.5,
        tasks: 4,
        treesPlanted: 1,
        noCarDays: 2,
        recycleTasks: 2,
        waterTasks: 1,
        socialTasks: 0,
        streak: 2,
        rank: 3,
        checkedTasks: [],
      },
      {
        email: "malika@eco.uz",
        pass: "1234",
        name: "Malika Yusupova",
        city: "Farg'ona viloyati",
        avatar: "👩‍🌾",
        xp: 650,
        co2: 24.1,
        tasks: 14,
        treesPlanted: 8,
        noCarDays: 12,
        recycleTasks: 10,
        waterTasks: 5,
        socialTasks: 4,
        streak: 9,
        rank: 1,
        checkedTasks: [],
      },
      {
        email: "jasur@gmail.com",
        pass: "1234",
        name: "Jasur Toshmatov",
        city: "Buxoro viloyati",
        avatar: "🦊",
        xp: 95,
        co2: 3.2,
        tasks: 2,
        treesPlanted: 0,
        noCarDays: 1,
        recycleTasks: 1,
        waterTasks: 0,
        socialTasks: 0,
        streak: 1,
        rank: 4,
        checkedTasks: [],
      },
    ];
    localStorage.setItem("ym_db", JSON.stringify(db));
  }
}

function getDB() {
  return JSON.parse(localStorage.getItem("ym_db")) || [];
}
function saveDB(db) {
  localStorage.setItem("ym_db", JSON.stringify(db));
}
function getLevel(xp) {
  return (
    LEVELS.slice()
      .reverse()
      .find((l) => xp >= l.minXP) || LEVELS[0]
  );
}

let CU = null; // Joriy foydalanuvchi (Current User)
let selAvIcon = "👨‍💻";

window.onload = function () {
  initDB();
  const sess = localStorage.getItem("ym_sess");
  if (sess) {
    CU = JSON.parse(sess);
    updateUserInDB();
    loadDash();
  }
};

// ══════════════════════════════════════════════
// AUTH LOGIC
// ══════════════════════════════════════════════
function doLogin() {
  const email = document.getElementById("l-email").value.trim().toLowerCase();
  const err = document.getElementById("l-err");
  if (!email) {
    err.innerText = "Email kiriting!";
    err.style.display = "block";
    return;
  }
  const db = getDB();
  const u = db.find((x) => x.email === email);
  if (!u) {
    err.innerText = "❌ Bu email tizimda topilmadi. Ro'yxatdan o'ting.";
    err.style.display = "block";
    return;
  }
  err.style.display = "none";
  CU = u;
  localStorage.setItem("ym_sess", JSON.stringify(CU));
  loadDash();
}

function quickLogin(e) {
  document.getElementById("l-email").value = e;
  doLogin();
}

function doReg() {
  const name = document.getElementById("r-name").value.trim();
  const email = document.getElementById("r-email").value.trim().toLowerCase();
  const city = document.getElementById("r-city").value;
  if (!name || !email) {
    toast("Barcha maydonlarni to'ldiring!");
    return;
  }
  const db = getDB();
  if (db.some((u) => u.email === email)) {
    toast("❌ Bu email band!");
    return;
  }
  const nu = {
    email,
    pass: "",
    name,
    city,
    avatar: selAvIcon,
    xp: 0,
    co2: 0,
    tasks: 0,
    treesPlanted: 0,
    noCarDays: 0,
    recycleTasks: 0,
    waterTasks: 0,
    socialTasks: 0,
    streak: 1,
    rank: db.length + 1,
    checkedTasks: [],
  };
  db.push(nu);
  saveDB(db);
  CU = nu;
  localStorage.setItem("ym_sess", JSON.stringify(CU));
  toast("🎉 Tabriklaymiz! Profilingiz yaratildi!");
  setTimeout(loadDash, 800);
}

function doLogout() {
  localStorage.removeItem("ym_sess");
  location.reload();
}

function goReg() {
  show("s-reg");
}
function goLogin() {
  show("s-login");
}

function selAv(btn, av) {
  document
    .querySelectorAll(".avatar-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selAvIcon = av;
}

function show(id) {
  ["s-login", "s-reg", "s-dash"].forEach((x) => {
    document.getElementById(x).classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

// ══════════════════════════════════════════════
// DASHBOARD LOGIC
// ══════════════════════════════════════════════
function loadDash() {
  show("s-dash");
  const lv = getLevel(CU.xp);
  document.getElementById("d-avatar").innerText = CU.avatar;
  document.getElementById("d-name").innerText = `Salom, ${CU.name}! 👋`;
  document.getElementById("d-loc").innerText = `📍 ${CU.city}`;
  document.getElementById("d-level-chip").innerText =
    `${lv.icon} Daraja: ${lv.n} — ${lv.name}`;
  document.getElementById("d-xp").innerText = CU.xp;
  document.getElementById("d-tasks").innerText = CU.tasks;
  document.getElementById("d-co2").innerText = CU.co2.toFixed(2) + " kg";

  // XP Progress panelini yangilash
  const nextLv = LEVELS[Math.min(lv.n, LEVELS.length - 1)];
  const cur = CU.xp - lv.minXP,
    needed = nextLv.maxXP - lv.minXP;
  const pct =
    lv.n === 10 ? 100 : Math.min(100, Math.round((cur / needed) * 100));
  document.getElementById("d-xp-cur").innerText = CU.xp + " XP";
  document.getElementById("d-xp-next").innerText =
    lv.n === 10 ? "MAX daraja!" : `Keyingi: ${nextLv.maxXP} XP`;
  document.getElementById("d-xp-bar").style.width = pct + "%";

  renderTasks();
  renderBadges();
  renderLevels();
  renderLB();
}

function renderTasks() {
  const el = document.getElementById("task-list");
  el.innerHTML = TASKS.map((t) => {
    const done = (CU.checkedTasks || []).includes(t.id);
    const catColors = {
      nature: "cat-nature",
      transport: "cat-transport",
      energy: "cat-energy",
      recycle: "cat-recycle",
      water: "cat-water",
      food: "cat-food",
    };
    return `<label class="task-item${done ? " done" : ""}" onclick="toggleTask('${t.id}',${t.xp},${t.co2})">
      <div class="task-left">
        <input type="checkbox" class="task-cb" ${done ? "checked" : ""} onclick="event.stopPropagation()">
        <div class="task-info">
          <span class="task-name">${t.name}</span>
          <div class="task-meta"><span class="cat-pill ${catColors[t.cat] || ""}">${t.catLabel}</span> &nbsp; ${t.tip}</div>
        </div>
      </div>
      <div class="task-right">
        <span class="xp-pill">+${t.xp} XP</span>
        <span class="co2-pill">${t.co2} kg CO₂</span>
      </div>
    </label>`;
  }).join("");
}

function toggleTask(id, xp, co2) {
  if (!CU.checkedTasks) CU.checkedTasks = [];
  const idx = CU.checkedTasks.indexOf(id);
  if (idx === -1) {
    CU.checkedTasks.push(id);
    CU.xp += xp;
    CU.tasks += 1;
    CU.co2 += co2;
    // Statistika hisoblagichlari
    if (id === "t1") CU.treesPlanted = (CU.treesPlanted || 0) + 1;
    if (id === "t4") CU.noCarDays = (CU.noCarDays || 0) + 1;
    if (id === "t2" || id === "t8")
      CU.recycleTasks = (CU.recycleTasks || 0) + 1;
    if (id === "t5") CU.waterTasks = (CU.waterTasks || 0) + 1;
    if (id === "t10") CU.socialTasks = (CU.socialTasks || 0) + 1;
  } else {
    CU.checkedTasks.splice(idx, 1);
    CU.xp = Math.max(0, CU.xp - xp);
    CU.tasks = Math.max(0, CU.tasks - 1);
    CU.co2 = Math.max(0, CU.co2 - co2);
    if (id === "t1") CU.treesPlanted = Math.max(0, (CU.treesPlanted || 0) - 1);
    if (id === "t4") CU.noCarDays = Math.max(0, (CU.noCarDays || 0) - 1);
    if (id === "t2" || id === "t8")
      CU.recycleTasks = Math.max(0, (CU.recycleTasks || 0) - 1);
    if (id === "t5") CU.waterTasks = Math.max(0, (CU.waterTasks || 0) - 1);
    if (id === "t10") CU.socialTasks = Math.max(0, (CU.socialTasks || 0) - 1);
  }
  CU.co2 = Math.round(CU.co2 * 100) / 100;
  localStorage.setItem("ym_sess", JSON.stringify(CU));
  updateUserInDB();
  loadDash();
}

function renderBadges() {
  const el = document.getElementById("badges-grid");
  el.innerHTML = BADGES.map((b) => {
    const earned = b.cond(CU);
    return `<div class="badge-card${earned ? (b.legendary ? " legendary" : " earned") : " locked"}">
      ${earned ? `<div class="badge-earned-tag">${b.legendary ? "AFSONAVIY" : "✓"}</div>` : ""}
      <span class="badge-icon">${b.icon}</span>
      <div class="badge-name">${b.name}</div>
      <div class="badge-desc">${b.desc}</div>
    </div>`;
  }).join("");
}

function renderLevels() {
  const el = document.getElementById("levels-grid");
  const cur = getLevel(CU.xp);
  el.innerHTML = LEVELS.map((l) => {
    const reached = CU.xp >= l.minXP;
    const isCur = cur.n === l.n;
    return `<div class="level-card${isCur ? " current" : reached ? " reached" : " locked-lv"}">
      ${isCur ? '<div class="current-tag">Hozirgi daraja</div>' : ""}
      <div class="level-card-icon">${l.icon}</div>
      <div class="level-card-num">Daraja ${l.n}</div>
      <div class="level-card-name">${l.name}</div>
      <div class="level-card-req">${l.minXP} – ${l.maxXP === 99999 ? "∞" : l.maxXP} XP</div>
    </div>`;
  }).join("");
}

// ══════════════════════════════════════════════
// REYTING VA QO'SHIMCHA MANTIQlar (TIKLANDI)
// ══════════════════════════════════════════════
function renderLB() {
  const db = getDB();
  const sorted = [...db].sort((a, b) => b.xp - a.xp);
  const maxXP = sorted[0] ? sorted[0].xp : 100;

  const el = document.getElementById("lb-list");
  el.innerHTML = sorted
    .map((u, index) => {
      const rank = index + 1;
      let rankClass = "";
      if (rank === 1) rankClass = " gold";
      if (rank === 2) rankClass = " silver";
      if (rank === 3) rankClass = " bronze";

      const isMe = u.email === CU.email;
      const pct = maxXP > 0 ? Math.round((u.xp / maxXP) * 100) : 0;

      return `<div class="lb-item${isMe ? " me" : ""}">
      <div class="lb-rank${rankClass}">${rank}</div>
      <div class="lb-avatar">${u.avatar}</div>
      <div class="lb-name-wrap">
        <div class="lb-name">${u.name}${isMe ? " (Siz)" : ""}</div>
        <div class="lb-city">${u.city}</div>
      </div>
      <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px">
        <div class="lb-xp">${u.xp} XP</div>
        <div class="lb-bar-wrap">
          <div class="lb-bar" style="width:${pct}%"></div>
        </div>
      </div>
    </div>`;
    })
    .join("");
}

function switchTab(tabId, btn) {
  document
    .querySelectorAll(".tab")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelectorAll(".tab-content")
    .forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById(tabId).classList.add("active");
}

function updateUserInDB() {
  let db = getDB();
  const idx = db.findIndex((x) => x.email === CU.email);
  if (idx !== -1) {
    db[idx] = CU;
  } else {
    db.push(CU);
  }
  // Ranklarni qayta saralash
  db.sort((a, b) => b.xp - a.xp);
  db.forEach((u, i) => {
    u.rank = i + 1;
  });
  saveDB(db);

  // Joriy ob'ektni ham yangilab qo'yamiz
  const myUpdated = db.find((x) => x.email === CU.email);
  if (myUpdated) CU = myUpdated;
}

function saveData() {
  updateUserInDB();
  localStorage.setItem("ym_sess", JSON.stringify(CU));
  toast("💾 Ma'lumotlar muvaffaqiyatli saqlandi va reyting yangilandi!");
  loadDash();
}

function shareScore() {
  const lv = getLevel(CU.xp);
  const text = `🌱 YashilMakon platformasidagi natijam:\n⭐ Daraja: ${lv.n} — ${lv.name}\n⚡ Jami: ${CU.xp} XP\n🌍 Tejalgan CO₂: ${CU.co2.toFixed(2)} kg!\nSiz ham sayyoramizni asrashga hissa qo'shing!`;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      toast("📤 Natija nusxalandi! Do'stlaringizga yuboring.");
    });
  } else {
    alert(text);
  }
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.innerText = msg;
  t.classList.add("show");
  setTimeout(() => {
    t.classList.remove("show");
  }, 3000);
}
