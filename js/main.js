/* ============================================================
   СЕБЕЯ — общая логика сайта (бренд-сайт, 3 тетради)
   ============================================================
   Структура сайта (с 14.12.2026):
   index.html         — главная бренда (3 тетради)
   otpusti.html       — лендинг «Отпусти» (в продаже)
   vydoh.html         — «Выдох» (скоро → сбор почт)
   svoe-mesto.html    — «Своё место» (в работе → сбор почт)
   checkout-print.html — чекаут печатных версий:
                        адрес/телефон/почта ДО оплаты → Lava.Top
   ============================================================ */

const CONFIG = {
  products: {
    /* ---------- «Отпусти» ---------- */
    pdf: {
      id: "otpusti-pdf",
      name: "«Отпусти» PDF-версия",
      price: 490,
      /* Оплата Lava.Top: PDF-версия */
      url: "https://app.lava.top/products/d0a444b6-ec53-4417-826b-59d496d91623",
      payUrl: "https://app.lava.top/products/d0a444b6-ec53-4417-826b-59d496d91623",
    },
    notebook: {
      id: "otpusti-print",
      name: "«Отпусти» печатная тетрадь",
      price: 1990,
      /* Печатная версия: СНАЧАЛА чекаут (адрес/телефон/почта), ПОТОМ оплата */
      url: "checkout-print.html?product=otpusti",
      payUrl: "https://app.lava.top/products/44dd7d06-3316-44d5-84ea-d45d9c98f136",
    },

    /* ---------- «Выдох» ---------- */
    "vydoh-pdf": {
      id: "vydoh-pdf",
      name: "«Выдох» PDF-версия",
      price: 490,
      url: "https://app.lava.top/products/59b7533f-2aa0-456c-990a-f8bae9be663a",
      payUrl: "https://app.lava.top/products/59b7533f-2aa0-456c-990a-f8bae9be663a",
    },
    "vydoh-nb": {
      id: "vydoh-print",
      name: "«Выдох» печатная тетрадь",
      price: 1990,
      url: "checkout-print.html?product=vydoh",
      payUrl: "https://app.lava.top/products/c02b3ae3-c832-4c97-a749-475b02accbaa",
    },

    /* ---------- «Своё место» ---------- */
    "svoe-pdf": {
      id: "svoe-pdf",
      name: "«Своё место» PDF-версия",
      price: 490,
      url: "https://app.lava.top/products/25ee1af2-0ae5-4c64-adec-2f4292550eef",
      payUrl: "https://app.lava.top/products/25ee1af2-0ae5-4c64-adec-2f4292550eef",
    },
    "svoe-nb": {
      id: "svoe-print",
      name: "«Своё место» печатная тетрадь",
      price: 1990,
      url: "checkout-print.html?product=svoe",
      payUrl: "https://app.lava.top/products/f5b7b63c-1ef0-4e20-b95f-5b1cd4e0a078",
    },
  },

  /* Чекаут печатных версий. Добавляй новые тетради сюда:
     когда появятся продукты Lava и цены — просто добавь объект
     (name, price, cover, payUrl) и печатная кнопка продукта начнёт работать. */
  print: {
    otpusti: {
      id: "otpusti-print",
      name: "«Отпусти» печатная тетрадь",
      title: "Печатная тетрадь «Отпусти»",
      price: 1990,
      cover: "img/cover.jpg",
      payUrl: "https://app.lava.top/products/44dd7d06-3316-44d5-84ea-d45d9c98f136",
    },
    vydoh: {
      id: "vydoh-print",
      name: "«Выдох» печатная тетрадь",
      title: "Печатная тетрадь «Выдох»",
      price: 1990,
      cover: "img/free-vydoh/vydoh-01.jpg",
      payUrl: "https://app.lava.top/products/c02b3ae3-c832-4c97-a749-475b02accbaa",
    },
    svoe: {
      id: "svoe-print",
      name: "«Своё место» печатная тетрадь",
      title: "Печатная тетрадь «Своё место»",
      price: 1990,
      cover: "img/free-svoe/svoe-01.jpg",
      payUrl: "https://app.lava.top/products/f5b7b63c-1ef0-4e20-b95f-5b1cd4e0a078",
    },
  },
};

/* ---------- Утилиты ---------- */

function formatRub(n) {
  return n.toLocaleString("ru-RU") + " ₽";
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- Аналитика: Яндекс.Метрика ---------- */

const METRIKA_ID = 113660247; // счётчик Яндекс.Метрики

/* Отправляем цель Метрики → переходим на оплату
   (страховка: если ответ Метрики затянется, переход всё равно случится) */
function reachGoalAndGo(goalId, url) {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    window.location.href = url;
  };
  if (typeof ym === "function") {
    try {
      ym(METRIKA_ID, "reachGoal", goalId, null, go);
      setTimeout(go, 800);
    } catch (err) {
      go();
    }
  } else {
    go();
  }
}

/* ---------- Мобильное меню-гамбургер ---------- */

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("navToggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.textContent = open ? "✕" : "☰";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.textContent = "☰";
      toggle.setAttribute("aria-expanded", "false");
    });
  });
});

/* ---------- Точки-индикаторы под «Пролистайте тетрадь» ---------- */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".preview-row").forEach((row) => {
    const cards = row.querySelectorAll(".preview-card");
    if (!cards.length) return;

    const dots = document.createElement("div");
    dots.className = "preview-dots";

    cards.forEach((card, i) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "dot";
      d.setAttribute("aria-label", "Кадр " + (i + 1));
      d.addEventListener("click", () => {
        card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      });
      dots.appendChild(d);
    });

    row.insertAdjacentElement("afterend", dots);
    const dotEls = dots.querySelectorAll(".dot");

    function update() {
      /* активная точка — карточка, чей центр ближе к центру видимой части
         ( карточки прилипают по центру, поэтому считаем центры, а не левый край) */
      const rowRect = row.getBoundingClientRect();
      const center = row.scrollLeft + row.clientWidth / 2;
      let idx = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = (rect.left - rowRect.left) + row.scrollLeft + rect.width / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < bestDist) { bestDist = dist; idx = i; }
      });
      dotEls.forEach((d, i) => {
        d.classList.toggle("active", i === idx);
        d.classList.toggle("seen", i < idx);
      });
    }

    row.addEventListener("scroll", () => window.requestAnimationFrame(update));
    update();
  });
});

/* ---------- Кнопки оплаты ---------- */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-buy]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const product = CONFIG.products[btn.dataset.buy];
      if (!product) return;

      const url = (product.url || "").trim();
      if (!url) {
        showToast("Оплата скоро заработает — подключаем этот формат");
        return;
      }
      /* Meta Pixel: событие InitiateCheckout для рекламного кабинета */
      if (typeof fbq === "function") {
        try {
          fbq("track", "InitiateCheckout", {
            content_name: product.name,
            content_ids: [product.id],
            content_type: "product",
            value: product.price,
            currency: "RUB",
          });
        } catch (err) { /* пиксель недоступен — не мешаем покупке */ }
      }
      reachGoalAndGo("buy_" + btn.dataset.buy, url.replace(/\{SUM\}/g, String(product.price)));
    });
  });
});

/* ---------- Формы «Сообщить о выходе» (тетради в работе) ----------
   form[data-notify="vydoh" | "svoe"] — одно поле email.
   Уходит в ту же таблицу заявок (Форма = notify) + уведомление в TG. */

const NOTIFY_ENDPOINT = "https://script.google.com/macros/s/AKfycbx8DTR5Wq1RLVYtgNW1bALi2l9UI3kBXE8LTi9PS-8GSLQQifTlkkSFOnWEgnscAQCm/exec";

const NOTIFY_PRODUCT_NAMES = {
  vydoh: "«Выдох» (уведомление о выходе)",
  svoe: "«Своё место» (уведомление о выходе)",
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("form[data-notify]").forEach((form) => {
    const productKey = form.dataset.notify;
    const productTitle = NOTIFY_PRODUCT_NAMES[productKey] || productKey;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const email = (emailInput.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailInput.classList.add("is-invalid");
        emailInput.focus();
        showToast("Подскажи почту — например, name@mail.ru");
        return;
      }
      emailInput.classList.remove("is-invalid");

      const payload = {
        form: "notify",
        product_name: productTitle,
        price: "",
        email: email,
        comment: "Хочу узнать о выходе тетради",
        page: location.href,
        referrer: document.referrer || "прямой заход",
        date: new Date().toISOString(),
      };

      try {
        fetch(NOTIFY_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(payload),
        }).catch(() => {});
      } catch (err) { /* почта важнее таблицы */ }

      /* Цели: Метрика + Meta Pixel (Lead) */
      try {
        if (typeof ym === "function") ym(METRIKA_ID, "reachGoal", "notify_" + productKey);
      } catch (err) {}
      try {
        if (typeof fbq === "function") fbq("track", "Lead", { content_name: productTitle });
      } catch (err) {}

      const btn = form.querySelector("button[type='submit']");
      if (btn) {
        btn.dataset.label = btn.textContent;
        btn.textContent = "Готово! Мы напишем первыми 🌿";
        btn.disabled = true;
      }
      showToast("Спасибо! Напишем на почту, как только тетрадь выйдет");
      emailInput.value = "";
    });
  });
});

/* ---------- Видео-история: своя кнопка Play ---------- */

(function () {
  const wrap = document.querySelector(".story-player");
  if (!wrap) return;
  const video = wrap.querySelector("video");
  const playBtn = wrap.querySelector(".story-play");

  playBtn.addEventListener("click", function () {
    video.play();
  });
  video.addEventListener("play", function () { wrap.classList.add("playing"); });
  video.addEventListener("pause", function () { wrap.classList.remove("playing"); });
  video.addEventListener("ended", function () { wrap.classList.remove("playing"); });
})();
