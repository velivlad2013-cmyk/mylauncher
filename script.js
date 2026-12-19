const modsData = [
  { sep: true, id: "c1", title: "01. CORE AND USER INTERFACE" },
  { catId: "c1", num: "001", prio: "#01", on: true, title: "Mod Configuration Menu", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "20 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c1", num: "002", prio: "#02", on: true, title: "Sorting Plus", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "9 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c1", num: "003", prio: "#03", on: true, title: "Seamless Inventory Sort", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "16 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c1", num: "004", prio: "#04", on: true, title: "Crooks Faction Identification UI", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "14 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c1", num: "005", prio: "#05", on: true, title: "iTheon PDA Taskboard", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "17 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { sep: true, id: "c2", title: "02. HANDS, WEAPONS AND SCOPES" },
  { catId: "c2", num: "006", prio: "#07", on: true, title: "Duxs Innumerable Character Kit", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "5767 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "007", prio: "#08", on: true, title: "M.H.P. Hands Pack", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "878 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "008", prio: "#09", on: true, title: "Boomsticks and Sharpsticks", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "6824 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "009", prio: "#10", on: true, title: "HD Inventory Icons Framework", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "6 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "010", prio: "#11", on: true, title: "Maids Vanilla HD Icons 4-31", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "65 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "011", prio: "#12", on: true, title: "Only BaS Weapons in the Zone", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "98 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "012", prio: "#13", on: true, title: "Anomaly New Pistol Hud", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "21 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "013", prio: "#14", on: true, title: "Knife and Pistol in Binoculars Slot", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "3 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "014", prio: "#15", on: true, title: "Parallax Reflex Sights", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "6 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "015", prio: "#16", on: true, title: "Shader 3D Scopes", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "60 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "016", prio: "#17", on: true, title: "Shader 3D Scopes BaS Patch", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "1067 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "017", prio: "#18", on: true, title: "Yet Another Knife Reanimation", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "32 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "018", prio: "#19", on: true, title: "Simple Flashlight Replacer", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "9 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c2", num: "019", prio: "#20", on: true, title: "Nicer Flashlights and Headlamps", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "4 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { sep: true, id: "c3", title: "03. GAMEPLAY AND MOVEMENT" },
  { catId: "c3", num: "020", prio: "#22", on: true, title: "Ledge Climbing Mantling (База)", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "6 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c3", num: "021", prio: "#23", on: true, title: "Ledge Grabbing Extended", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "31 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c3", num: "022", prio: "#24", on: true, title: "ZHOPA A-LIFE 2.0", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "47 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c3", num: "023", prio: "#25", on: true, title: "Perk Based Artefacts PBA", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "136 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c3", num: "024", prio: "#26", on: true, title: "Wearable Devices", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "743 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c3", num: "025", prio: "#27", on: true, title: "Backpacks By Tier", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "9 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c3", num: "026", prio: "#28", on: true, title: "Arszis Campfire Roasting", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "6 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c3", num: "027", prio: "#29", on: true, title: "look mom i can fly.3", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "1 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c3", num: "028", prio: "#30", on: true, title: "Small Talk2 2", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "5 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { sep: true, id: "c4", title: "04. IMMERSIVE ANIMATIONS" },
  { catId: "c4", num: "029", prio: "#32", on: true, title: "Food Drug and Drinks Animations", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "629 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "030", prio: "#33", on: true, title: "FDDA Enhanced Animations Medical and Exo", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "76 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "031", prio: "#34", on: true, title: "FDDA Enhanced Medical Bandage Sync Fix", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "3 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "032", prio: "#35", on: true, title: "FDDA Enhanced Animations Food and Drinks", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "168 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "033", prio: "#36", on: true, title: "FDDA Redone", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "419 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "034", prio: "#37", on: true, title: "Camera Reanimation Project INERTIA", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "59 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "035", prio: "#38", on: true, title: "Weapon Inertia Redux 7.2", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "44 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "036", prio: "#39", on: true, title: "On The Fly Attachments", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "21 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "037", prio: "#40", on: true, title: "DAR Detectors and Flashlights", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "182 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "038", prio: "#41", on: true, title: "Tactical Torch Reanimation DLTX", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "2 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "039", prio: "#42", on: true, title: "PDA Reanimated", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "10 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c4", num: "040", prio: "#43", on: true, title: "Better Hands Position for PDA Reanimation", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "1 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { sep: true, id: "c5", title: "05. GRAPHICS, SHADERS AND WEATHER" },
  { catId: "c5", num: "041", prio: "#45", on: true, title: "Dark Signal Blowout and Anomalies Audio", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "157 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "042", prio: "#46", on: true, title: "DLTX JSRS 4.0 Weapon Audio", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "1872 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "043", prio: "#47", on: true, title: "EFT Jump and Land SFX", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "18 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "044", prio: "#48", on: true, title: "Spatial Audio Rework", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "24 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "045", prio: "#49", on: true, title: "Beefs Shader Based NVGs", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "16 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "046", prio: "#50", on: true, title: "C Consciousness Grass and Trees Overhaul", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "538 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "047", prio: "#51", on: true, title: "Arrival Anomalies", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "1546 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "048", prio: "#52", on: true, title: "Screen Space Shaders Update", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "357 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "049", prio: "#53", on: true, title: "Full Condition Starter Gear", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "1 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "050", prio: "#54", on: true, title: "S T A L K E R  2 Ho C   Bolt", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "57 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." },
  { catId: "c5", num: "051", prio: "#55", on: true, title: "Full MCM Russian Localization", cat: "ЛИЧНАЯ СБОРКА АВТОРА", files: "8 шт. (личная сборка)", desc: "Компонент лично моей сборки S.T.A.L.K.E.R. Anomaly с авторскими хотфиксами, адаптацией порядка загрузки и проверкой совместимости." }
];

let selectedIdx = 1;
let currentFilter = "ALL";
const collapsedCats = new Set();

function navigate(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(b => b.classList.remove("active"));
  const target = document.getElementById("page-" + pageId);
  if (target) target.classList.add("active");
  const btn = document.querySelector(`.nav-link[data-page="${pageId}"]`);
  if (btn) btn.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderMods() {
  const box = document.getElementById("mods-container");
  if (!box) return;
  const q = (document.getElementById("mod-search")?.value || "").trim().toLowerCase();
  box.innerHTML = "";

  modsData.forEach((m, idx) => {
    if (m.sep) {
      if (currentFilter === "ALL" && !q) {
        const s = document.createElement("div");
        s.className = "mod-sep";
        const isCol = collapsedCats.has(m.id);
        s.textContent = (isCol ? "▸ " : "▾ ") + m.title;
        s.onclick = () => {
          if (collapsedCats.has(m.id)) collapsedCats.delete(m.id);
          else collapsedCats.add(m.id);
          renderMods();
        };
        box.appendChild(s);
      }
      return;
    }

    if (currentFilter === "ALL" && !q && collapsedCats.has(m.catId)) return;
    if (currentFilter === "ON" && !m.on) return;
    if (currentFilter === "OFF" && m.on) return;
    if (q && !m.title.toLowerCase().includes(q)) return;

    const row = document.createElement("div");
    row.className = "mod-row" + (idx === selectedIdx ? " selected" : "");
    row.innerHTML = `
      <div class="mono" style="color:var(--fg-dim)">${m.num}</div>
      <div class="mono" style="font-weight:700; color:${m.on ? 'var(--fg-white)' : 'var(--fg-dim)'}">${m.on ? 'ВКЛ' : 'ВЫКЛ'}</div>
      <div style="color:${m.on ? 'var(--fg-white)' : 'var(--fg-dim)'}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${m.title}</div>
      <div class="mono" style="text-align:right; color:var(--fg-dim)">${m.prio}</div>
    `;
    row.onclick = () => { selectedIdx = idx; updateCard(); renderMods(); };
    row.ondblclick = () => { m.on = !m.on; updateCard(); renderMods(); };
    box.appendChild(row);
  });
}

function updateCard() {
  const m = modsData[selectedIdx];
  if (!m || m.sep) return;
  document.getElementById("d-title").textContent = m.title;
  document.getElementById("d-cat").textContent = m.cat;
  document.getElementById("d-desc").textContent = m.desc;
  document.getElementById("d-status").textContent = m.on ? "Включён" : "Выключен";
  document.getElementById("d-prio").textContent = `${m.num} • ${m.prio}`;
  document.getElementById("d-files").textContent = m.files;
}

function toggleCurrentMod() {
  const m = modsData[selectedIdx];
  if (!m || m.sep) return;
  m.on = !m.on;
  updateCard();
  renderMods();
}

function filterMods(mode, btn) {
  currentFilter = mode;
  document.querySelectorAll(".filter-bar .mini-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderMods();
}

function switchTab(tab, btn) {
  document.querySelectorAll(".tab-pill").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const map = { screens: "block", mods: "grid", diag: "block", gfx: "block", saves: "block" };
  Object.keys(map).forEach(k => {
    const el = document.getElementById("tab-" + k);
    if (el) el.style.display = (tab === k) ? map[k] : "none";
  });
}

function selectSave(el, name, loc, fac, dt) {
  document.querySelectorAll(".save-row").forEach(r => r.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("sv-name").textContent = "СЕЙВ: " + name;
  document.getElementById("sv-loc").textContent = "ЛОКАЦИЯ: " + loc;
  document.getElementById("sv-fac").textContent = "ГРУППИРОВКА: " + fac;
  document.getElementById("sv-date").textContent = "ДАТА ЗАПИСИ: " + dt;
}

function setTheme(hex, btn) {
  document.documentElement.style.setProperty("--accent", hex);
  document.querySelectorAll(".dot").forEach(d => d.classList.remove("active"));
  btn.classList.add("active");
}

function toast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._tTimer);
  window._tTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

document.addEventListener("DOMContentLoaded", () => {
  renderMods();
  updateCard();
});



function showScreen(src, caption, btn) {
  document.querySelectorAll(".screen-tabs .mini-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const img = document.getElementById("screen-img");
  const fb = document.getElementById("screen-fallback");
  const cap = document.getElementById("screen-caption");
  if (cap) cap.textContent = caption;
  if (img) {
    img.style.display = "block";
    if (fb) fb.style.display = "none";
    img.src = src;
  }
}


function openAppModal(title, bodyHtml) {
  document.getElementById("m-win-title").textContent = title;
  document.getElementById("m-win-body").innerHTML = bodyHtml;
  document.getElementById("app-modal-backdrop").classList.add("open");
}

function closeAppModal() {
  document.getElementById("app-modal-backdrop").classList.remove("open");
}

function openConflictsModal() {
  const m = modsData[selectedIdx] || { title: "Выбранный мод", num: "001", prio: "#01" };
  const body = `
    <div style="color:var(--fg-white); font-weight:700; font-size:15px;">Анализ пересечений: ${m.title}</div>
    <div style="margin-top:4px;">Позиция в порядке загрузки: <strong>${m.num} (${m.prio})</strong></div>
    <div class="c-file-list">
      <div class="c-ok">✓ gamedata\\scripts\\${m.title.toLowerCase().replace(/[^a-z0-9]/g,'_').slice(0,18)}.script — Уникальный файл (0 конфликтов)</div>
      <div class="c-warn">⚡ gamedata\\configs\\ui\\ui_custom_msgs.xml — Перекрывает базу (Приоритет ${m.prio} выше)</div>
      <div class="c-ok">✓ Совместимость с MCM, BaS и Screen Space Shaders: Подтверждена</div>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px;">
      <button class="btn btn-accent" style="height:32px;" onclick="closeAppModal()">Понятно</button>
    </div>`;
  openAppModal("MYLAUNCHER // ИНСПЕКТОР КОНФЛИКТОВ И ПЕРЕЗАПИСЕЙ", body);
}

function openFomodModal() {
  const body = `
    <div style="color:var(--fg-white); font-weight:700; font-size:15px;">Мастер установки FOMOD / BAIN</div>
    <div style="margin:4px 0 12px;">Архив: <code>Example_Tactical_Addon_v2.4.7z</code> • Чтение <code>ModuleConfig.xml</code></div>
    <label class="fomod-opt">
      <input type="checkbox" checked disabled />
      <div><strong style="color:var(--fg-white);">01. Основной модуль (Core Files)</strong><div style="font-size:12px;">Обязательные скрипты и конфиги для S.T.A.L.K.E.R. Anomaly 1.5.3</div></div>
    </label>
    <label class="fomod-opt">
      <input type="checkbox" checked id="fomod-bas" />
      <div><strong style="color:var(--green);">02. Патч совместимости: Boomsticks and Sharpsticks (BaS)</strong><div style="font-size:12px;">Авто-подсказка: BaS найден в вашей сборке, патч рекомендован.</div></div>
    </label>
    <label class="fomod-opt">
      <input type="checkbox" checked id="fomod-sss" />
      <div><strong style="color:var(--green);">03. Патч для Screen Space Shaders + 3D Scopes</strong><div style="font-size:12px;">Исправляет отображение линз и отражений.</div></div>
    </label>
    <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px;">
      <button class="btn" style="height:32px;" onclick="closeAppModal()">Отмена</button>
      <button class="btn btn-accent" style="height:32px;" onclick="installDemoFomod()">Установить в сборку</button>
    </div>`;
  openAppModal("FOMOD WIZARD // УСТАНОВКА АРХИВА", body);
}

function installDemoFomod() {
  const nextNum = String(modsData.filter(x => !x.sep).length + 1).padStart(3, "0");
  modsData.push({
    catId: "c1", num: nextNum, prio: "#" + nextNum, on: true,
    title: "Example Tactical Addon (FOMOD Test)",
    cat: "УСТАНОВЛЕНО ЧЕРЕЗ FOMOD WIZARD",
    files: "24 шт. (4.2 МБ)",
    desc: "Тестовый мод, только что установленный через интерактивный FOMOD-мастер на сайте с выбранными патчами BaS и SSS."
  });
  selectedIdx = modsData.length - 1;
  renderMods();
  updateCard();
  closeAppModal();
  toast("Мод установлен и добавлен в конец списка!");
}

function runDeployDemo() {
  const body = `
    <div style="color:var(--fg-white); font-weight:700;">Создание жёстких ссылок (NTFS CreateHardLink)...</div>
    <div class="deploy-bar"><div id="dep-fill" class="deploy-fill"></div></div>
    <div id="dep-txt" class="mono" style="font-size:11.5px; color:var(--green);">Подготовка папок gamedata...</div>`;
  openAppModal("HARDLINK DEPLOY // ЗАПУСК ANOMALY DX11 AVX", body);
  setTimeout(() => { const f = document.getElementById("dep-fill"); if(f) f.style.width = "100%"; }, 50);
  setTimeout(() => { const t = document.getElementById("dep-txt"); if(t) t.textContent = "✓ Готово за 0.28 сек! Запуск AnomalyDX11AVX.exe -nointro"; }, 480);
  setTimeout(() => closeAppModal(), 1500);
}

function runSortDemo() {
  const body = `
    <div style="color:var(--fg-white); font-weight:700;">Автосортировка (SmartAutoSort Engine)</div>
    <div class="c-file-list">
      <div class="c-ok">✓ 01. Core &amp; UI: Mod Configuration Menu закреплён первым</div>
      <div class="c-ok">✓ 02. Hands &amp; Weapons: Патчи BaS и 3D Scopes выстроены после баз</div>
      <div class="c-ok">✓ 05. Graphics: Enhanced Shaders → SSS → Atmospherics проверены</div>
    </div>
    <div style="text-align:right;"><button class="btn btn-accent" style="height:30px;" onclick="closeAppModal()">Готово</button></div>`;
  openAppModal("SMART AUTO-SORT // ПОРЯДОК ЗАГРУЗКИ", body);
}

function openSettingsModal() {
  const body = `
    <div style="color:var(--fg-white); font-weight:700; margin-bottom:10px;">Параметры MYLAUNCHER v14.3 ALPHA</div>
    <div class="c-file-list">
      <div>Папка Anomaly: <span style="color:var(--fg-white);">C:\\games\\S.T.A.L.K.E.R Anomaly</span></div>
      <div>Профиль модов: <span style="color:var(--fg-white);">C:\\games\\MyLauncher\\mods</span></div>
      <div class="c-ok">✓ Пропуск интро (-nointro) • Буст приоритета CPU • Автосортировка FOMOD</div>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:14px;">
      <button class="btn" style="height:32px;" onclick="toast('Дамп сборки и xray.log сохранён на Рабочий стол!')">📋 Дамп для ИИ</button>
      <button class="btn btn-accent" style="height:32px;" onclick="closeAppModal()">Сохранить и закрыть</button>
    </div>`;
  openAppModal("⌖ НАСТРОЙКИ // MYLAUNCHER v14.3", body);
}

// ================= PREMIUM MOTION & SPOTLIGHT FX =================
document.addEventListener("DOMContentLoaded", () => {
  // 1. Магнитный блик за курсором на всех карточках
  document.querySelectorAll(".bento-card, .hero-card, .download-panel, .m-link-card, .cl-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
      card.style.setProperty("--my", (e.clientY - rect.top) + "px");
    });
  });

  // 2. Каскадное появление элементов при скролле
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("is-visible"), (idx % 6) * 55);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(".bento-card, .compare-table-wrap, .download-panel, .hero-card, .m-link-card, .cl-card, .faq-item").forEach(el => {
    el.classList.add("reveal-item");
    observer.observe(el);
  });

  // 3. Деликатный 3D-параллакс окна лаунчера
  const appWin = document.querySelector(".app-window");
  if (appWin) {
    appWin.addEventListener("mousemove", e => {
      const r = appWin.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      appWin.style.transform = `perspective(1400px) rotateY(${(x * 1.6).toFixed(2)}deg) rotateX(${(-y * 1.2).toFixed(2)}deg)`;
    });
    appWin.addEventListener("mouseleave", () => {
      appWin.style.transform = "perspective(1400px) rotateY(0deg) rotateX(0deg)";
    });
  }
});
const gfxDefaults = { mode: "Без рамки", upscaler: "DLSS", fps: "Авто", dens: "0.44", fov: "75" };
let gfxCurrent = { ...gfxDefaults };

function updateGfxCounter() {
  let count = 0;
  for (const k in gfxDefaults) {
    if (String(gfxCurrent[k]) !== String(gfxDefaults[k])) count++;
  }
  const el = document.getElementById("gfx-mod-cnt");
  if (el) el.textContent = "Изменённых: " + count;
}
function setGfxParam(key, val) {
  gfxCurrent[key] = val;
  updateGfxCounter();
}
function resetGfxCnt(msg) {
  gfxCurrent = { ...gfxDefaults };
  updateGfxCounter();
  toast(msg);
}
function setSeg(btn, key, val) {
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("accent-mini"));
  btn.classList.add("accent-mini");
  if (key) setGfxParam(key, val);
}
function openFileSearchDemo() {
  const body = `
    <div style="color:var(--fg-white); font-weight:700; font-size:15px;">🔍 Поиск по файлам модов и игры (Data)</div>
    <div style="margin:6px 0 10px;">Мгновенный поиск по 22 000+ файлам сборки в оперативной памяти:</div>
    <div class="c-file-list">
      <div class="c-ok">gamedata\\scripts\\ui_mcm.script &nbsp;&lt;--&nbsp; [001. Mod Configuration Menu]</div>
      <div class="c-ok">gamedata\\shaders\\r3\\ssfx_upscale_pos.ps &nbsp;&lt;--&nbsp; [052. Screen Space Shaders Update 24]</div>
      <div class="c-ok">gamedata\\anims\\camera_effects\\bolt_hoc.anm &nbsp;&lt;--&nbsp; [006. S.T.A.L.K.E.R. 2 HoC Bolt]</div>
    </div>
    <div style="display:flex; justify-content:flex-end; margin-top:12px;">
      <button class="btn btn-accent" style="height:32px;" onclick="closeAppModal()">Закрыть</button>
    </div>`;
  openAppModal("MYLAUNCHER // ПОИСК ПО ФАЙЛАМ СБОРКИ", body);
}
// ================= APPLE SPRING BUTTON PHYSICS (1 FILE, NO LIBS) =================
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".btn, .nav-link, .tab-pill, .mini-btn").forEach(btn => {
    let x = 0, y = 0, vx = 0, vy = 0;
    let toX = 0, toY = 0;
    let sx = 1, sy = 1, vsx = 0, vsy = 0;
    let toSx = 1, toSy = 1;
    let pressed = false, hovering = false, rafId = null;

    function tick() {
      vx += (toX - x) * 0.085 - vx * 0.14;
      vy += (toY - y) * 0.085 - vy * 0.14;
      x += vx; y += vy;

      vsx += (toSx - sx) * 0.11 - vsx * 0.18;
      vsy += (toSy - sy) * 0.11 - vsy * 0.18;
      sx += vsx; sy += vsy;

      btn.style.setProperty("--tx", x.toFixed(2) + "px");
      btn.style.setProperty("--ty", y.toFixed(2) + "px");
      btn.style.setProperty("--sx", sx.toFixed(4));
      btn.style.setProperty("--sy", sy.toFixed(4));

      if (Math.abs(toX - x) > 0.02 || Math.abs(vx) > 0.02 || Math.abs(toSx - sx) > 0.001 || Math.abs(vsx) > 0.001 || hovering || pressed) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }
    function startLoop() { if (!rafId) rafId = requestAnimationFrame(tick); }

    btn.addEventListener("pointerenter", () => {
      hovering = true;
      btn.style.setProperty("--light-op", "1");
      startLoop();
    });

    btn.addEventListener("pointermove", e => {
      const r = btn.getBoundingClientRect();
      const lx = e.clientX - r.left;
      const ly = e.clientY - r.top;
      btn.style.setProperty("--x", lx + "px");
      btn.style.setProperty("--y", ly + "px");

      const dx = lx - r.width / 2;
      const dy = ly - r.height / 2;
      toX = 8 * Math.tanh(dx / 90);
      toY = 5 * Math.tanh(dy / 70);

      if (pressed) {
        const far = Math.abs(dx) / (r.width || 1);
        toSx = 1.12 + far * 0.08;
        toSy = 1.12 - far * 0.04;
      }
      startLoop();
    });

    btn.addEventListener("pointerdown", e => {
      pressed = true;
      toSx = 1.14;
      toSy = 1.14;
      btn.style.setProperty("--light-op", "1");
      startLoop();
    });

    const release = () => {
      pressed = false;
      toSx = 1;
      toSy = 1;
      if (!hovering) {
        toX = 0; toY = 0;
        btn.style.setProperty("--light-op", "0");
      }
      startLoop();
    };
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointerleave", () => { hovering = false; release(); });
  });
});