const BAYILIKLER = [
  "HYSTER",
  "MANITOU",
  "UTILEV",
  "FG WILSON",
  "SOLIDEAL",
  "YANMAR",
  "BAE AKÜ",
  "BOLZONI"
];

const HIZMETLER = [
  {
    baslik: "KİRALAMA",
    aciklama: "Kısa ve uzun dönem forklift ile istif makinesi kiralama çözümleri.",
    talep: "Kiralama"
  },
  {
    baslik: "SATIŞ",
    aciklama: "İhtiyaca uygun kapasite ve özelliklerde sıfır ekipman tedariki.",
    talep: "Satış"
  },
  {
    baslik: "İKİNCİ EL",
    aciklama: "Kontrol edilmiş, çalışmaya hazır ikinci el makine seçenekleri.",
    talep: "İkinci El"
  },
  {
    baslik: "SERVİS",
    aciklama: "Periyodik bakım, arıza tespiti ve sahada hızlı teknik müdahale.",
    talep: "Servis"
  },
  {
    baslik: "YEDEK PARÇA",
    aciklama: "Uyumlu ve orijinal yedek parça, lastik ve akü tedariki.",
    talep: "Yedek Parça"
  }
];

function renderBrands() {
  const grid = document.getElementById("brandsGrid");
  if (!grid) return;
  grid.innerHTML = BAYILIKLER.map(
    (marka) => `<div class="brand-card">${marka}</div>`
  ).join("");
}

function renderServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;
  grid.innerHTML = HIZMETLER.map(
    (item) => `
      <article class="service-card">
        <div>
          <h3>${item.baslik}</h3>
          <p>${item.aciklama}</p>
        </div>
        <a href="#iletisim" class="service-link" data-service="${item.talep}">
          ${item.baslik} Talebi Oluştur →
        </a>
      </article>
    `
  ).join("");

  document.querySelectorAll(".service-link").forEach((link) => {
    link.addEventListener("click", () => {
      const select = document.getElementById("hizmetTipi");
      if (select && link.dataset.service) {
        select.value = link.dataset.service;
      }
    });
  });
}

function initNavigation() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function initForm() {
  const form = document.getElementById("quoteForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const adSoyad = document.getElementById("adSoyad").value.trim();
    const hizmetTipi = document.getElementById("hizmetTipi").value;
    status.textContent = `${adSoyad} için "${hizmetTipi}" talebiniz kaydedildi.`;
    form.reset();
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
renderBrands();
renderServices();
initNavigation();
initForm();
