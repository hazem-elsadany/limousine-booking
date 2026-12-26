/* El Saadany booking app — single-file static app */
const WA = "201126040466";
const LINKS = {
  facebook: "https://www.facebook.com/Elsadny.limousines/",
  instagram: "https://www.instagram.com/limousine.egypt",
  whatsapp: "https://wa.me/201126040466",
};
const IC = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  plane: '<path d="M3.5 13.5l17-5.2-6.6-4.6-1.7 4.5-6.1 2.2 6.1 2.2 1.7 4.6 2.9-3.1"/>',
  route: '<circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8.4 6H13a3.5 3.5 0 010 7h-2a3.5 3.5 0 000 7h4.6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  briefcase: '<rect x="3" y="7.5" width="18" height="12.5" rx="3"/><path d="M9 7.5V6a2.5 2.5 0 012.5-2.5h1A2.5 2.5 0 0115 6v1.5M3 13.5h18"/>',
  pin: '<path d="M12 21s7-6.1 7-11a7 7 0 10-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  phone: '<path d="M5 3.8h3l1.6 4-2 1.6a12 12 0 006 6l1.6-2 4 1.6v3a2 2 0 01-2.2 2A16.5 16.5 0 013 6a2 2 0 012-2.2z"/>',
  chat: '<path d="M20.5 12a8.5 8.5 0 01-12.4 7.5L3.5 20.5l1.2-4.2A8.5 8.5 0 1120.5 12z"/>',
  shield: '<path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c0-3 2.5-5.2 5.5-5.2s5.5 2.2 5.5 5.2"/>',
  key: '<circle cx="8.5" cy="8.5" r="4.5"/><path d="M11.7 11.7L20 20M17 17l2-2M14.5 14.5l2-2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>',
  fwd: '<path d="M9 5l7 7-7 7"/>',
  alert: '<path d="M12 4l8.5 15h-17z"/><path d="M12 10v4M12 16.6v.1"/>',
  refresh: '<path d="M20 12a8 8 0 10-2.6 5.9"/><path d="M20 5.5V12h-6"/>',
};
const CAR_ART = {
  sedan: "sedan", vip: "vip", suv: "suv", van: "van", hiace: "hiace", coaster: "coaster", coach: "coach",
};
const CARS = [
  { id: "sedan", ar: "سيدان", en: "Sedan", mAr: "4 مقاعد · 2 شنطة", mEn: "4 seats · 2 bags" },
  { id: "vip", ar: "VIP", en: "VIP", mAr: "4 مقاعد · 3 شنط · موديل فخم", mEn: "4 seats · 3 bags · executive" },
  { id: "suv", ar: "SUV", en: "SUV", mAr: "7 مقاعد · 4 شنط", mEn: "7 seats · 4 bags" },
  { id: "van", ar: "H1 فان", en: "H1 Van", mAr: "7 مقاعد · 6 شنط", mEn: "7 seats · 6 bags" },
  { id: "hiace", ar: "هاي إس", en: "Hiace", mAr: "14 مقعد · 10 شنط", mEn: "14 seats · 10 bags" },
  { id: "coaster", ar: "كوستر", en: "Coaster", mAr: "22 مقعد · 15 شنطة", mEn: "22 seats · 15 bags" },
  { id: "coach", ar: "أتوبيس 50 راكب", en: "50-seat coach", mAr: "50 مقعد · 30 شنطة", mEn: "50 seats · 30 bags" },
];
const SERVICES = [
  { id: "airport", icon: "plane", ar: "استقبال مطار", en: "Airport pickup", dAr: "استقبال وتوصيل لكل المطارات", dEn: "Arrivals and departures at every airport" },
  { id: "intercity", icon: "route", ar: "سفر بين المحافظات", en: "Intercity", dAr: "القاهرة والإسكندرية والساحل وأي محافظة", dEn: "Cairo, Alexandria and the coast" },
  { id: "daily", icon: "clock", ar: "تشغيل يومي بالسائق", en: "Daily chauffeur", dAr: "عربية وسواق معاك طول اليوم", dEn: "A car and driver all day" },
  { id: "corporate", icon: "briefcase", ar: "تعاقد شركات وهيئات", en: "Corporate contract", dAr: "توريد عربيات وسواقين بعقد شهري", dEn: "Cars and drivers on contract" },
];
const PLACES = [
  { ar: "مطار القاهرة", en: "Cairo Airport" }, { ar: "مطار برج العرب", en: "Borg El Arab Airport" },
  { ar: "مدينة نصر", en: "Nasr City" }, { ar: "المعادي", en: "Maadi" },
  { ar: "التجمع الخامس", en: "Fifth Settlement" }, { ar: "الشيخ زايد", en: "Sheikh Zayed" },
  { ar: "وسط البلد", en: "Downtown" }, { ar: "الإسكندرية", en: "Alexandria" }, { ar: "العلمين", en: "El Alamein" },
];
const SLOTS = ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"];

const _now0 = new Date();
const S = {
  lang: "ar", screen: "welcome", service: "", car: "vip",
  from: "", to: "", date: isoOf(_now0), calY: _now0.getFullYear(), calM: _now0.getMonth(),
  h12: 8, min: 0, ampm: "AM", time: "",
  name: "", phone: "", pax: 2, bags: 2, flight: "", notes: "",
  errors: {}, focus: null, booking: null, lookup: "", mode: "id", results: null, found: null,
};

const L = (a, b) => (S.lang === "ar" ? a : b);
const svg = (n, c) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="${c || ""}">${IC[n] || IC.check}</svg>`;
const waIcon = (c) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" class="${c || ""}"><path d="M12.04 2.2c-5.42 0-9.82 4.4-9.82 9.82 0 1.73.45 3.42 1.31 4.9L2.2 21.8l5-1.31a9.78 9.78 0 004.84 1.27c5.42 0 9.82-4.4 9.82-9.82S17.46 2.2 12.04 2.2zm0 17.9c-1.5 0-2.98-.4-4.26-1.16l-.3-.18-3.03.79.8-2.95-.2-.31a8.1 8.1 0 01-1.24-4.32 8.13 8.13 0 018.13-8.12c4.48 0 8.12 3.64 8.12 8.12s-3.64 8.13-8.12 8.13z"/></svg>`;
const fbIcon = (c) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" class="${c || ""}"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg>`;
const igIcon = (c) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" class="${c || ""}"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none"/></svg>`;

const AR_W = ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"];
const AR_WS = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
const EN_WS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const EN_W = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const AR_M = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const EN_M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function pad2(n) { return String(n).padStart(2, "0"); }
function isoOf(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
function dateOf(iso) { const p = String(iso).split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function todayISO() { return isoOf(new Date()); }
function buildDays() {
  const out = [];
  const base = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    out.push({
      d: d.getDate(), m: d.getMonth(), y: d.getFullYear(), iso: d.toISOString().slice(0, 10),
      wAr: AR_W[d.getDay()], wEn: EN_W[d.getDay()], mAr: AR_M[d.getMonth()], mEn: EN_M[d.getMonth()],
      today: i === 0,
    });
  }
  return out;
}
const DAYS = buildDays();

/* ---------- storage ---------- */
const KEY = "sd_bookings_v1";
function loadBookings() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; }
}
function saveBooking(b) {
  try {
    const all = loadBookings();
    all.unshift(b);
    localStorage.setItem(KEY, JSON.stringify(all.slice(0, 40)));
  } catch (e) { /* storage may be blocked */ }
}
function bookingStatus(b) {
  const mins = (Date.now() - b.ts) / 60000;
  if (mins > 120) return "done";
  if (mins > 45) return "driver";
  if (mins > 12) return "price";
  return "sent";
}

/* ---------- shared chrome ---------- */
function social() {
  return `<div class="social">
    <a href="${LINKS.facebook}" target="_blank" rel="noopener noreferrer" aria-label="${L("السعدني جروب على فيسبوك", "El Saadany Group on Facebook")}" title="${L("فيسبوك", "Facebook")}">${fbIcon()}</a>
    <a href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer" aria-label="${L("السعدني جروب على إنستجرام", "El Saadany Group on Instagram")}" title="${L("إنستجرام", "Instagram")}">${igIcon()}</a>
    <a href="${LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="${L("تواصل واتساب", "Chat on WhatsApp")}" title="WhatsApp">${waIcon()}</a>
  </div>
  <div class="socialnote">${L("السعدني جروب · خدمات الليموزين", "El Saadany Group · Limousine services")}</div>`;
}
function topbar(title, sub, step, total) {
  return `<div class="topbar">
    <button class="iconbtn" onclick="go('back')" aria-label="back"><span class="back">${svg("back")}</span></button>
    <div class="title">${title}${sub ? `<div class="sub">${sub}</div>` : ""}</div>
    <button class="langpill" onclick="toggleLang()">${L("EN", "ع")}</button>
  </div>
  ${step ? `<div class="steps">${Array.from({ length: total }, (_, i) => `<i class="${i < step ? "on" : ""}"></i>`).join("")}</div>` : ""}`;
}

/* ---------- screens ---------- */
function welcome() {
  return `<div class="welcome">
    <div class="glow"></div>
    <div class="langsw">
      <button class="${S.lang === "ar" ? "on" : ""}" onclick="setLang('ar')">العربية</button>
      <button class="${S.lang === "en" ? "on" : ""}" onclick="setLang('en')">English</button>
    </div>
    <img class="logohero" src="img/logo-onblue.png" alt="السعدني جروب — خدمات الليموزين">
    <h1>${L("احجز عربيتك", "Book your car")}<br>${L("في دقيقة", "in a minute")}</h1>
    <p class="lead">${L("ليموزين مطارات، سفر بين المحافظات، وتشغيل يومي بالسائق. خدمة 24 ساعة.", "Airport transfers, intercity travel and daily chauffeur service. Available 24/7.")}</p>
    <div class="pop">
      <div class="tile" style="background:rgba(218,169,67,.15);color:var(--gold)">${svg("route")}</div>
      <div class="grow"><div class="t">${L("الأكثر طلبًا", "Most booked")}</div><div class="n">${L("مطار القاهرة ← مدينة نصر", "Cairo Airport → Nasr City")}</div></div>
      <div style="color:var(--gold)">${svg("fwd")}</div>
    </div>
    <div style="flex:1"></div>
    <div class="trust">
      <div>${svg("clock")}${L("24 ساعة", "24/7")}</div><div>${svg("shield")}${L("سواقين محترفين", "Pro drivers")}</div><div>${svg("chat")}${L("تأكيد سريع", "Fast reply")}</div>
    </div>
    <button class="btn gold" onclick="go('service')">${L("ابدأ الحجز", "Start booking")} ${svg("fwd")}</button>
    <button class="btn ghost" style="margin-top:10px;background:transparent;border-color:rgba(255,255,255,.2);color:#fff" onclick="go('bookings')">${L("حجوزاتي", "My bookings")}</button>
    <div class="wfoot">alsadanygroup.com · 0112 604 0466</div>
    ${social()}
  </div>`;
}
function service() {
  return `<div class="screen">
    ${topbar(L("نوع الرحلة", "Trip type"), L("خطوة 1 من 5", "Step 1 of 5"), 1, 5)}
    <div class="body">
      <h1>${L("إيه نوع الرحلة؟", "What kind of trip?")}</h1>
      <p class="lead">${L("اختار الخدمة اللي محتاجها", "Choose the service you need")}</p>
      ${SERVICES.map((s) => `<div class="row ${S.service === s.id ? "sel" : ""}" onclick="pick('service','${s.id}')">
        <div class="tile">${svg(s.icon)}</div>
        <div class="grow"><div class="name">${L(s.ar, s.en)}</div><div class="meta">${L(s.dAr, s.dEn)}</div></div>
        <div class="radio">${svg("check")}</div>
      </div>`).join("")}
    </div>
    <div class="footer">
      <button class="btn gold" ${S.service ? "" : "disabled"} onclick="go('car')">${L("التالي", "Continue")} ${svg("fwd")}</button>
      ${social()}
    </div>
  </div>`;
}
function car() {
  return `<div class="screen">
    ${topbar(L("اختار العربية", "Choose your car"), L("خطوة 2 من 5", "Step 2 of 5"), 2, 5)}
    <div class="body">
      <p class="lead" style="margin-bottom:14px">${L("7 فئات — اختار حسب عدد الركاب والشنط", "7 classes — pick by seats and bags")}</p>
      ${CARS.map((c) => `<div class="row ${S.car === c.id ? "sel" : ""}" onclick="pick('car','${c.id}')">
        <div class="carart"><img src="assets/cars/${c.id}.jpg" alt="${L(c.ar, c.en)}" loading="lazy"></div>
        <div class="grow"><div class="name">${L(c.ar, c.en)}</div><div class="meta">${L(c.mAr, c.mEn)}</div></div>
        <div class="radio">${svg("check")}</div>
      </div>`).join("")}
    </div>
    <div class="footer">
      <p class="note">${L("مفيش أسعار على الأبليكيشن — السعر بيوصلك على واتساب بعد الطلب", "No prices in the app — your price arrives on WhatsApp after the request")}</p>
      <button class="btn gold" onclick="go('route')">${L("التالي", "Continue")} ${svg("fwd")}</button>
      ${social()}
    </div>
  </div>`;
}
function route() {
  return `<div class="screen">
    ${topbar(L("مسار الرحلة", "Your route"), L("خطوة 3 من 5", "Step 3 of 5"), 3, 5)}
    <div class="body">
      <div class="card" style="padding:16px">
        <div style="display:flex;gap:12px;align-items:flex-start">
          <div class="tile" style="width:32px;height:32px;border-radius:50%;background:var(--gold-pale);color:var(--gold-deep)">${svg("pin")}</div>
          <div class="grow"><div class="meta">${L("من", "Pick-up")}</div><input id="from" class="bare" placeholder="${L("مكان الانطلاق", "Pick-up point")}" value="${esc(S.from)}" onfocus="S.focus='from'" oninput="S.from=this.value"></div>
        </div>
        <div style="border-top:1px dashed var(--line);margin:14px 0 14px 44px"></div>
        <div style="display:flex;gap:12px;align-items:flex-start">
          <div class="tile" style="width:32px;height:32px;border-radius:50%;background:rgba(6,38,95,.07);color:var(--navy)">${svg("pin")}</div>
          <div class="grow"><div class="meta">${L("إلى", "Drop-off")}</div><input id="to" class="bare" placeholder="${L("اكتب العنوان أو اختار من الأماكن", "Enter an address or pick a place")}" value="${esc(S.to)}" onfocus="S.focus='to'" oninput="S.to=this.value"></div>
        </div>
      </div>
      <div class="grp">${L("أماكن شائعة", "Popular places")}</div>
      <div>${PLACES.map((p) => { const v = L(p.ar, p.en); return `<span class="chip ${S.from === v || S.to === v ? "on" : ""}" onclick="pickPlace('${esc(v)}')">${v}</span>`; }).join("")}</div>
      <div class="placehint">${L("بيملا الخانة اللي بتكتب فيها", "Fills the field you are typing in")}</div>
    </div>
    <div class="footer">
      <button class="btn gold" ${S.from && S.to ? "" : "disabled"} onclick="go('when')">${L("التالي", "Continue")} ${svg("fwd")}</button>
      ${social()}
    </div>
  </div>`;
}
function when() {
  const err = S.errors.time;
  const now = new Date();
  const y = S.calY, m = S.calM;
  const firstDow = new Date(y, m, 1).getDay();
  const dim = new Date(y, m + 1, 0).getDate();
  const todayIso = todayISO();
  const atCurrentMonth = y === now.getFullYear() && m === now.getMonth();
  const lastAllowed = new Date(now.getFullYear(), now.getMonth() + 24, 1);
  const atLastMonth = y === lastAllowed.getFullYear() && m === lastAllowed.getMonth();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(0);
  for (let d = 1; d <= dim; d++) cells.push(d);
  const grid = cells.map((d) => {
    if (!d) return `<span class="calcell empty"></span>`;
    const iso = `${y}-${pad2(m + 1)}-${pad2(d)}`;
    const past = iso < todayIso;
    const on = S.date === iso;
    return `<button class="calcell${on ? " on" : ""}${past ? " off" : ""}${iso === todayIso ? " today" : ""}"${past ? " disabled" : ""} onclick="pickDate('${iso}')">${d}</button>`;
  }).join("");
  const hours = Array.from({ length: 12 }, (_, i) => i + 1)
    .map((h) => `<option value="${h}"${S.h12 === h ? " selected" : ""}>${h}</option>`).join("");
  const mins = Array.from({ length: 60 }, (_, i) => i)
    .map((mm) => `<option value="${mm}"${S.min === mm ? " selected" : ""}>${pad2(mm)}</option>`).join("");
  return `<div class="screen">
    ${topbar(L("الموعد", "Date and time"), L("خطوة 4 من 5", "Step 4 of 5"), 4, 5)}
    <div class="body">
      <div class="calhead">
        <button class="calnav" onclick="shiftMonth(-1)"${atCurrentMonth ? " disabled" : ""} aria-label="${L("الشهر السابق", "Previous month")}">${svg("back")}</button>
        <div class="caltitle">${L(AR_M[m], EN_M[m])} ${y}</div>
        <button class="calnav" onclick="shiftMonth(1)"${atLastMonth ? " disabled" : ""} aria-label="${L("الشهر الجاي", "Next month")}">${svg("fwd")}</button>
      </div>
      <div class="caldow">${(S.lang === "ar" ? AR_WS : EN_WS).map((w) => `<span>${w}</span>`).join("")}</div>
      <div class="calgrid">${grid}</div>
      <div class="picked">${svg("check")}<b>${dateLabel()}</b></div>

      <div class="grp">${svg("clock")}${L("الوقت", "Time")}</div>
      <div class="timepick${err ? " err" : ""}">
        <select class="tsel" aria-label="${L("الساعة", "Hour")}" onchange="setHour(this.value)">${hours}</select>
        <span class="tsep">:</span>
        <select class="tsel" aria-label="${L("الدقايق", "Minutes")}" onchange="setMin(this.value)">${mins}</select>
        <div class="ampm">
          <button class="${S.ampm === "AM" ? "on" : ""}" onclick="setAmpm('AM')">${L("ص", "AM")}</button>
          <button class="${S.ampm === "PM" ? "on" : ""}" onclick="setAmpm('PM')">${L("م", "PM")}</button>
        </div>
      </div>
      ${err ? `<div class="hint">${svg("alert")}${L("اختار وقت بعد الوقت الحالي", "Pick a time later than now")}</div>` : ""}
      <div class="meta" style="margin-top:8px">${L("12 ساعة — اختار الساعة والدقايق صباحًا أو مساءً", "12-hour clock — pick the hour, the minutes and AM or PM")}</div>

      <div class="note-card" style="margin-top:18px">
        <div style="color:var(--wa-dark)">${waIcon()}</div>
        <div><div class="t">${L("السعر بيوصلك على واتساب", "Your price comes on WhatsApp")}</div>
        <p>${L("بعد ما تبعت الطلب، بنحدد السعر حسب المسار والموعد والعربية ونبعته لك.", "After you send the request we price it by route, time and car, and send it to you.")}</p></div>
      </div>
    </div>
    <div class="footer">
      <button class="btn gold" onclick="validateTime()">${L("التالي", "Continue")} ${svg("fwd")}</button>
      ${social()}
    </div>
  </div>`;
}
function shiftMonth(d) {
  const dt = new Date(S.calY, S.calM + d, 1);
  S.calY = dt.getFullYear(); S.calM = dt.getMonth();
  render();
}
function pickDate(iso) { S.date = iso; S.errors = {}; render(); }
function setHour(v) { S.h12 = Number(v) || 12; }
function setMin(v) { S.min = Number(v) || 0; }
function setAmpm(v) { S.ampm = v; render(); }
function time24() {
  let h = S.h12 % 12;
  if (S.ampm === "PM") h += 12;
  return pad2(h) + ":" + pad2(S.min);
}
function time12() {
  return S.h12 + ":" + pad2(S.min) + " " + (S.ampm === "AM" ? L("ص", "AM") : L("م", "PM"));
}
function validateTime() {
  S.errors = {};
  const iso = S.date || todayISO();
  if (iso === todayISO()) {
    const now = new Date();
    const [h, mm] = time24().split(":").map(Number);
    if (h * 60 + mm <= now.getHours() * 60 + now.getMinutes()) { S.errors = { time: 1 }; render(); return; }
  }
  S.time = time24();
  go("details");
}

function details() {
  const e = S.errors;
  return `<div class="screen">
    ${topbar(L("بيانات الراكب", "Passenger details"), L("خطوة 5 من 5", "Step 5 of 5"), 5, 5)}
    <div class="body">
      ${e.top ? `<div style="display:flex;gap:10px;align-items:center;border:1px solid #f0c9cb;background:#fdf3f3;border-radius:14px;padding:12px;margin-bottom:14px;color:#a52930;font-size:12.5px;font-weight:700">${svg("alert")}${L("فيه بيانات محتاجة تصحيح قبل ما نكمل", "Some details need fixing before you continue")}</div>` : ""}
      <label class="lb">${L("الاسم بالكامل", "Full name")}</label>
      <div class="field ${e.name ? "err" : ""}">${svg("users")}<input id="name" placeholder="${L("اكتب اسمك", "Type your name")}" value="${esc(S.name)}" oninput="S.name=this.value"></div>
      ${e.name ? `<div class="hint">${svg("alert")}${L("اكتب الاسم بالكامل زي البطاقة", "Enter your full name as on your ID")}</div>` : ""}
      <label class="lb">${L("رقم الموبايل", "Mobile number")}</label>
      <div class="field ${e.phone ? "err" : ""}" dir="ltr"><b style="color:var(--navy);font-size:14px">+20</b><input id="phone" inputmode="numeric" placeholder="101 234 5678" value="${esc(S.phone)}" oninput="S.phone=this.value" style="text-align:start;font-size:16px"></div>
      ${e.phone ? `<div class="hint">${svg("alert")}${L("رقم الموبايل لازم يبقى 11 رقم", "A mobile number has 11 digits")}</div>` : ""}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div><label class="lb">${L("عدد الركاب", "Passengers")}</label>
          <div class="field" style="justify-content:space-between"><button class="stepbtn" onclick="step('pax',-1)">−</button><b>${S.pax}</b><button class="stepbtn" onclick="step('pax',1)">+</button></div></div>
        <div><label class="lb">${L("عدد الشنط", "Luggage")}</label>
          <div class="field" style="justify-content:space-between"><button class="stepbtn" onclick="step('bags',-1)">−</button><b>${S.bags}</b><button class="stepbtn" onclick="step('bags',1)">+</button></div></div>
      </div>
      <label class="lb">${L("رقم الطيارة (اختياري)", "Flight number (optional)")}</label>
      <div class="field">${svg("plane")}<input placeholder="MS 985" value="${esc(S.flight)}" oninput="S.flight=this.value"></div>
      <label class="lb">${L("ملاحظات (اختياري)", "Notes (optional)")}</label>
      <div class="field" style="height:auto;padding:12px 14px"><input placeholder="${L("كرسي أطفال، استقبال في صالة الوصول", "child seat, meet inside arrivals")}" value="${esc(S.notes)}" oninput="S.notes=this.value"></div>
    </div>
    <div class="footer">
      <button class="btn gold" onclick="validate()">${L("راجع الحجز", "Review booking")} ${svg("fwd")}</button>
      ${social()}
    </div>
  </div>`;
}
function review() {
  const c = CARS.find((x) => x.id === S.car);
  const sv = SERVICES.find((x) => x.id === S.service);
  return `<div class="screen">
    ${topbar(L("مراجعة الحجز", "Review booking"), L("خطوة 5 من 5", "Step 5 of 5"), 5, 5)}
    <div class="body">
      <div class="card">
        <div class="kv" style="border-bottom:1px solid var(--line)"><span>${L("الخدمة", "Service")}</span><b>${L(sv.ar, sv.en)}</b></div>
        <div class="kv"><span>${L("العربية", "Car")}</span><b>${L(c.ar, c.en)}</b></div>
        <div class="kv"><span>${L("المسار", "Route")}</span><b>${esc(S.from)} ← ${esc(S.to)}</b></div>
        <div class="kv"><span>${L("الموعد", "Date")}</span><b>${dateLabel()} · ${time12()}</b></div>
        <div class="kv"><span>${L("الركاب", "Passengers")}</span><b>${S.pax} ${L("راكب", "pax")} · ${S.bags} ${L("شنطة", "bags")}</b></div>
      </div>
      <div class="note-card">
        <div style="color:var(--wa-dark)">${waIcon()}</div>
        <div><div class="t">${L("السعر بيوصلك على واتساب", "Your price comes on WhatsApp")}</div>
        <p>${L("مفيش سعر ثابت على الأبليكيشن. بنحدد السعر حسب المسار والموعد والعربية، ونبعته لك على واتساب بعد الطلب.", "No fixed price in the app. We price the trip by route, time and car, and send it to you on WhatsApp.")}</p></div>
      </div>
      <div class="card" style="margin-top:12px">
        <div class="kv"><span>${L("الاسم", "Name")}</span><b>${esc(S.name)}</b></div>
        <div class="kv"><span>${L("الموبايل", "Mobile")}</span><b dir="ltr">+20 ${esc(S.phone.replace(/^0/, ""))}</b></div>
      </div>
      <div class="card" style="margin-top:12px;padding:14px;display:flex;align-items:center;gap:10px">
        <div style="color:var(--wa-dark)">${waIcon()}</div>
        <p style="margin:0;font-size:11.5px;line-height:1.6;color:var(--muted)">${L("هنبعت التأكيد على نفس رقم واتساب ده — تأكد إنه شغال.", "We will confirm on this same WhatsApp number — make sure it is active.")}</p>
      </div>
    </div>
    <div class="footer">
      <button class="btn wa" onclick="send()">${waIcon()}${L("أرسل الحجز على واتساب", "Send booking on WhatsApp")}</button>
      <p class="note" style="margin-top:10px">${L("هيتفتح واتساب برسالة فيها كل التفاصيل — ابعت وبس", "WhatsApp opens with every detail — just send")}</p>
      ${social()}
    </div>
  </div>`;
}
function done() {
  const b = S.booking;
  return `<div class="screen" style="background:var(--surface)">
    <div class="done-hero">
      <img class="road" src="img/road.png" alt="">
      <div class="check">${svg("check")}</div>
      <h1>${L("تم إرسال طلبك", "Request sent")}</h1>
      <p>${L("فريق الحجز هيراجع الطلب ويبعتلك السعر على واتساب خلال 5 دقايق.", "Our team will review the request and send your price on WhatsApp within 5 minutes.")}</p>
      <div class="pill"><span style="opacity:.6;font-weight:600;font-size:10.5px">${L("رقم الطلب", "Order")}</span><span dir="ltr">${b.id}</span></div>
    </div>
    <div class="body" style="margin-top:16px">
      <div class="card">
        <div class="kv" style="border-bottom:1px solid var(--line)"><span>${L("المسار", "Route")}</span><b>${esc(b.from)} ← ${esc(b.to)}</b></div>
        <div class="kv"><span>${L("الموعد", "Date")}</span><b>${b.dateLabel} · ${b.time}</b></div>
        <div class="kv"><span>${L("العربية", "Car")}</span><b>${b.carLabel}</b></div>
        <div class="kv" style="background:rgba(251,243,224,.6)"><span>${L("السعر", "Price")}</span><b>${L("هيوصلك على واتساب", "Sent to you on WhatsApp")}</b></div>
      </div>
      <div class="card" style="margin-top:12px">
        <div class="timeline">
          <div class="tl done"><div class="dot">${svg("check")}</div><div class="txt">${L("استلمنا طلبك", "Request received")}</div></div>
          <div class="tl next"><div class="dot">${svg("clock")}</div><div class="txt">${L("السعر والعربية على واتساب", "Price and car sent on WhatsApp")}</div></div>
          <div class="tl next"><div class="dot">${svg("clock")}</div><div class="txt">${L("السواق بيتواصل معاك قبل الموعد", "Your driver contacts you before pickup")}</div></div>
        </div>
      </div>
    </div>
    <div class="footer">
      <button class="btn wa" onclick="openWa()">${waIcon()}${L("افتح واتساب", "Open WhatsApp")}</button>
      <div class="navrow">
        <button class="btn ghost" onclick="go('bookings')">${L("حجوزاتي", "My bookings")}</button>
        <button class="btn ghost" onclick="restart()">${L("حجز تاني", "New booking")}</button>
      </div>
      ${social()}
    </div>
  </div>`;
}
function bookings() {
  return `<div class="screen">
    ${topbar(L("حجوزاتي", "My bookings"), "", 0, 0)}
    <div class="body">
      <h1>${L("تابع حجزك", "Track your booking")}</h1>
      <p class="lead">${L("من غير حساب — برقم الحجز أو رقم الموبايل اللي حجزت بيه.", "No account needed — use your booking number or the mobile you booked with.")}</p>
      <div class="card" style="padding:16px">
        <div class="seg">
          <button class="${S.mode === "id" ? "on" : ""}" onclick="S.mode='id';render()">${L("رقم الحجز", "Booking no.")}</button>
          <button class="${S.mode === "phone" ? "on" : ""}" onclick="S.mode='phone';render()">${L("رقم الموبايل", "Mobile")}</button>
        </div>
        <div class="field" style="margin-top:12px">${svg("key")}<input id="lookup" placeholder="${S.mode === "id" ? "SD-24817" : "101 234 5678"}" value="${esc(S.lookup)}" oninput="S.lookup=this.value" dir="ltr"></div>
        <button class="btn gold" style="height:50px;font-size:15px;margin-top:12px" onclick="findBooking()">${L("اعرض الحجز", "View booking")}</button>
      </div>
      <div id="results">${resultsHTML()}</div>
    </div>
    <div class="footer">
      <p class="note">${L("كل حجز بيتسجل على رقم الموبايل اللي حجزت بيه.", "Every booking is saved to the mobile number you booked with.")}</p>
      ${social()}
    </div>
  </div>`;
}
function resultsHTML() {
  if (S.results === null) return "";
  if (!S.results.length) return `<div class="empty">${L("مفيش حجز بالرقم ده على الجهاز ده.", "No booking with that number on this device.")}<br>${L("جرّب رقم الموبايل اللي حجزت بيه، أو كلّمنا على واتساب.", "Try the mobile you booked with, or message us on WhatsApp.")}</div>`;
  return `<div class="grp">${L("حجوزاتك", "Your bookings")}</div>` + S.results.map((b) => {
    const st = bookingStatus(b);
    const label = { sent: L("تم إرسال الطلب", "Request sent"), price: L("السعر اتبعت على واتساب", "Price sent on WhatsApp"), driver: L("السواق اتعين", "Driver assigned"), done: L("الرحلة خلصت", "Trip completed") }[st];
    return `<div class="card" style="margin-bottom:12px;overflow:hidden" onclick="openBooking('${b.id}')">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 16px;border-bottom:1px solid var(--line)">
        <b dir="ltr" style="font-size:11px;color:var(--navy)">${b.id}</b>
        <span style="background:var(--gold-pale);color:var(--gold-deep);font-size:10px;font-weight:700;border-radius:99px;padding:4px 10px">${label}</span>
      </div>
      <div style="padding:12px 16px">
        <div style="font-size:13.5px;font-weight:700">${esc(b.from)} ← ${esc(b.to)}</div>
        <div class="meta">${b.dateLabel} · ${b.time} · ${b.carLabel}</div>
      </div>
    </div>`;
  }).join("");
}
function bookingDetail() {
  const b = S.found;
  const st = bookingStatus(b);
  const order = ["sent", "price", "driver", "done"];
  const idx = order.indexOf(st);
  const steps = [
    { k: "sent", ar: "تم إرسال الطلب", en: "Request sent" },
    { k: "price", ar: "السعر اتبعت على واتساب", en: "Price sent on WhatsApp" },
    { k: "driver", ar: "السواق اتعين", en: "Driver assigned" },
    { k: "done", ar: "الرحلة خلصت", en: "Trip completed" },
  ];
  return `<div class="screen" style="background:var(--surface)">
    <div class="done-hero" style="border-radius:0 0 36px 36px;padding-bottom:22px">
      <img class="road" src="img/road.png" alt="">
      <div style="display:flex;align-items:center;gap:12px;position:relative">
        <button class="iconbtn" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2);color:#fff" onclick="go('bookings')"><span class="back">${svg("back")}</span></button>
        <div style="flex:1;text-align:center;font-weight:700;font-size:14px">${L("حجز", "Booking")} <span dir="ltr">${b.id}</span></div>
        <button class="langpill" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2);color:#fff" onclick="toggleLang()">${L("EN", "ع")}</button>
      </div>
      <div style="text-align:start;margin-top:14px;position:relative">
        <span style="display:inline-flex;gap:6px;align-items:center;background:var(--gold);color:var(--navy-950);border-radius:99px;padding:5px 12px;font-size:10.5px;font-weight:700">${svg("key")}${steps[idx][L("ar", "en")]}</span>
        <div style="font-size:18px;font-weight:900;margin-top:10px">${esc(b.from)} ← ${esc(b.to)}</div>
        <div style="font-size:11.5px;color:rgba(255,255,255,.65);margin-top:4px">${b.dateLabel} · ${b.time} · ${b.carLabel}</div>
      </div>
    </div>
    <div class="body" style="margin-top:16px">
      <div class="card">
        <div style="padding:16px 16px 6px;font-size:12px;font-weight:700">${L("حالة الحجز", "Booking status")}</div>
        <div class="timeline">
          ${steps.map((s) => {
            const i = order.indexOf(s.k);
            const cls = i < idx ? "done" : i === idx ? "now" : "next";
            return `<div class="tl ${cls}"><div class="dot">${svg(i <= idx ? "check" : "clock")}</div><div class="txt">${L(s.ar, s.en)}</div></div>`;
          }).join("")}
        </div>
      </div>
      <div class="card" style="margin-top:12px">
        <div class="kv"><span>${L("الخدمة", "Service")}</span><b>${b.serviceLabel}</b></div>
        <div class="kv"><span>${L("الركاب", "Passengers")}</span><b>${b.pax} · ${b.bags} ${L("شنطة", "bags")}</b></div>
        <div class="kv"><span>${L("السعر", "Price")}</span><b>${L("على واتساب", "On WhatsApp")}</b></div>
      </div>
    </div>
    <div class="footer">
      <button class="btn wa" onclick="openWa('${b.id}')">${waIcon()}${L("كلّمنا على واتساب", "Message us on WhatsApp")}</button>
      ${social()}
    </div>
  </div>`;
}

/* ---------- actions ---------- */
function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }
function setLang(l) { S.lang = l; document.documentElement.lang = l; document.body.dir = l === "ar" ? "rtl" : "ltr"; render(); }
function toggleLang() { setLang(S.lang === "ar" ? "en" : "ar"); }
function pick(k, v) { S[k] = v; render(); }
function pickPlace(p) {
  let target = S.focus;
  if (target !== "from" && target !== "to") target = !S.from ? "from" : (!S.to ? "to" : "to");
  S[target] = p;
  const other = target === "from" ? "to" : "from";
  S.focus = S[other] ? target : other;
  render();
  const el = document.getElementById(S.focus);
  if (el) { el.focus(); if (el.setSelectionRange) el.setSelectionRange(el.value.length, el.value.length); }
}
function step(k, d) { S[k] = Math.max(1, Math.min(60, S[k] + d)); render(); }
function go(where) {
  if (where === "back") {
    const back = { service: "welcome", car: "service", route: "car", when: "route", details: "when", review: "details", bookings: "welcome", done: "welcome" };
    S.screen = back[S.screen] || "welcome";
  } else S.screen = where;
  window.scrollTo(0, 0);
  render();
}
function validate() {
  const e = {};
  if (S.name.trim().length < 3) e.name = 1;
  const digits = normPhone(S.phone);
  if (!(digits.length === 11 && digits.startsWith("01")) && !(digits.length === 10 && digits.startsWith("1"))) e.phone = 1;
  if (!S.date) e.time = 1;
  S.errors = e;
  if (Object.keys(e).length) { e.top = 1; render(); return; }
  S.phone = digits.length === 10 ? "0" + digits : digits;
  S.screen = "review"; window.scrollTo(0, 0); render();
}
function normPhone(v) {
  const map = { "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
  let d = String(v || "").replace(/[٠-٩]/g, (c) => map[c]).replace(/\D/g, "");
  if (d.startsWith("20") && d.length > 11) d = d.slice(2);
  return d;
}
function carLabel() { const c = CARS.find((x) => x.id === S.car); return L(c.ar, c.en); }
function serviceLabel() { const s = SERVICES.find((x) => x.id === S.service); return L(s.ar, s.en); }
function dateLabel() { const d = dateOf(S.date || todayISO()); return L(AR_W[d.getDay()] + " " + d.getDate() + " " + AR_M[d.getMonth()], EN_W[d.getDay()] + " " + d.getDate() + " " + EN_M[d.getMonth()]); }
function orderMessage() {
  return [
    "م/" + S.name.trim(),
    S.phone.trim(),
    S.from.trim() + " الي " + S.to.trim(),
    dateLabel() + " الساعة " + time12(),
    carLabel(),
    "الخدمة: " + serviceLabel(),
    "عدد الركاب: " + S.pax + " · الشنط: " + S.bags + (S.flight ? " · طيارة " + S.flight : ""),
    S.notes ? "ملاحظات: " + S.notes : "",
    "السعدني لليموزين",
    "01126040466 - 01007382125",
  ].filter(Boolean).join("\n");
}
function send() {
  const id = "SD-" + (Math.floor(Math.random() * 90000) + 10000);
  S.booking = {
    id, ts: Date.now(), name: S.name.trim(), phone: S.phone.trim(),
    from: S.from.trim(), to: S.to.trim(), time: S.time,
    dateLabel: dateLabel(), carLabel: carLabel(), serviceLabel: serviceLabel(),
    pax: S.pax, bags: S.bags, flight: S.flight, notes: S.notes,
  };
  saveBooking(S.booking);
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(orderMessage()), "_blank");
  S.screen = "done"; window.scrollTo(0, 0); render();
}
function openWa(id) {
  const b = id ? loadBookings().find((x) => x.id === id) : S.booking;
  const text = b ? "مرحبا، بخصوص حجزي " + b.id + " — " + b.from + " ← " + b.to + " — " + b.dateLabel + " " + b.time : "مرحبا";
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank");
}
function restart() {
  S.service = ""; S.car = "vip"; S.from = ""; S.to = ""; S.time = "";
  S.date = todayISO(); S.calY = new Date().getFullYear(); S.calM = new Date().getMonth();
  S.h12 = 8; S.min = 0; S.ampm = "AM";
  S.name = ""; S.phone = ""; S.pax = 2; S.bags = 2; S.flight = ""; S.notes = ""; S.errors = {};
  S.screen = "service"; window.scrollTo(0, 0); render();
}
function findBooking() {
  const q = (S.lookup || "").trim().toLowerCase().replace(/\s/g, "");
  const all = loadBookings();
  if (!q) { S.results = []; render(); return; }
  S.results = all.filter((b) => {
    if (S.mode === "id") return b.id.toLowerCase().replace(/\s/g, "") === q || b.id.toLowerCase().replace(/\s/g, "").endsWith(q);
    const a = b.phone.replace(/\D/g, ""), c = q.replace(/\D/g, "");
    return c.length >= 6 && a.endsWith(c.slice(-9));
  });
  render();
}
function openBooking(id) {
  const b = loadBookings().find((x) => x.id === id);
  if (!b) return;
  S.found = b; S.screen = "bookingdetail"; window.scrollTo(0, 0); render();
}

/* ---------- render ---------- */
function render() {
  const map = { welcome, service, car, route, when, details, review, done, bookings, bookingdetail: bookingDetail };
  document.getElementById("app").innerHTML = (map[S.screen] || welcome)();
  document.documentElement.lang = S.lang;
  document.body.dir = S.lang === "ar" ? "rtl" : "ltr";
  const inp = document.getElementById("lookup");
  if (inp) inp.focus({ preventScroll: true });
}
const qs = new URLSearchParams(location.search);
if (qs.get("demo") === "1") {
  S.service = "airport"; S.car = "vip"; S.from = "مطار القاهرة (T3)"; S.to = "مدينة نصر";
  S.h12 = 8; S.min = 0; S.ampm = "AM"; S.time = "08:00"; S.name = "أحمد سيد"; S.phone = "01012345678";
}
if (qs.get("err") === "1") { S.errors = { name: 1, phone: 1, top: 1 }; }
if (qs.get("lang") === "en") S.lang = "en";
if (qs.get("s")) {
  S.screen = qs.get("s");
  if (S.screen === "done") {
    S.booking = { id: "SD-24817", ts: Date.now(), name: S.name, phone: S.phone, from: S.from, to: S.to, time: time12(), dateLabel: dateLabel(), carLabel: carLabel(), serviceLabel: serviceLabel(), pax: S.pax, bags: S.bags };
  }
}
setLang(S.lang);
