/* ==========================================================
   联系方式配置区 —— 只改这三行即可，改完提交就生效
   whatsapp：国家码 + 号码，纯数字，例如 "8613800000000"、"85291234567"
   telegram：用户名，不带 @，例如 "dtmb_hk"
   wechat  ：微信号，例如 "dtmb_hk"
   ========================================================== */
const CONTACT = {
  whatsapp: "",
  telegram: "",
  wechat: "",
};

const WA_TEXT = "你好，我在深圳，想咨询地面波天线安装，我的位置是：";

/* ---------- 生成 WhatsApp / Telegram 链接 ---------- */
function waHref() {
  const num = String(CONTACT.whatsapp || "").replace(/[^\d]/g, "");
  return num ? `https://wa.me/${num}?text=${encodeURIComponent(WA_TEXT)}` : "";
}
function tgHref() {
  const name = String(CONTACT.telegram || "").replace(/^@/, "").trim();
  return name ? `https://t.me/${name}` : "";
}

/* ---------- 提示浮层 ---------- */
const toastEl = document.getElementById("toast");
let toastTimer = null;
function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ---------- 复制微信 ---------- */
async function copyWechat() {
  const id = String(CONTACT.wechat || "").trim();
  if (!id) {
    toast("微信号还没填，稍后再来～");
    return;
  }
  try {
    await navigator.clipboard.writeText(id);
    toast(`微信号 ${id} 已复制，打开微信搜索添加`);
  } catch (e) {
    toast(`微信号：${id}（长按复制）`);
  }
  const tip = document.querySelector("[data-wechat-tip]");
  if (tip) {
    tip.innerHTML = `微信号：<b>${id}</b>`;
    tip.hidden = false;
  }
}

/* ---------- 绑定所有联系入口 ---------- */
function wireContacts() {
  const wa = waHref();
  const tg = tgHref();

  document.querySelectorAll('[data-contact="whatsapp"]').forEach((el) => {
    if (wa) {
      el.setAttribute("href", wa);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.setAttribute("href", "#contact");
      el.addEventListener("click", (e) => {
        if (!wa) {
          e.preventDefault();
          toast("WhatsApp 号码待填写");
        }
      });
    }
  });

  document.querySelectorAll('[data-contact="telegram"]').forEach((el) => {
    if (tg) {
      el.setAttribute("href", tg);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.setAttribute("href", "#contact");
      el.addEventListener("click", (e) => {
        if (!tg) {
          e.preventDefault();
          toast("Telegram 待填写");
        }
      });
    }
  });

  document.querySelectorAll('[data-contact="wechat"]').forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      copyWechat();
    });
  });

  // 已配置微信时，直接把号码显示在联系卡片里
  const tip = document.querySelector("[data-wechat-tip]");
  if (tip && CONTACT.wechat) {
    tip.innerHTML = `微信号：<b>${CONTACT.wechat}</b>`;
    tip.hidden = false;
  }
}

/* ---------- 微信内打开时的下载提示 ---------- */
function wireDownload() {
  const isWeChat = /MicroMessenger/i.test(navigator.userAgent);
  const link = document.querySelector(".dl-btn");
  if (!link) return;

  if (!isWeChat) return;

  const hint = document.querySelector("[data-dl-hint]");
  if (hint) hint.hidden = false;

  link.addEventListener("click", (e) => {
    e.preventDefault();
    toast("微信里请点右上角「···」，选「在浏览器打开」后再下载");
  });
}

/* ---------- 滚动进场 ---------- */
function wireReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- 启动 ---------- */
wireContacts();
wireDownload();
wireReveal();
