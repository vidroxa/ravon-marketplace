(function () {
  "use strict";

  if (!window.RAVON_APP || window.RAVON_APP.role !== "admin") return;

  var T = {
    stores_title: { ru: "Заявки магазинов", tg: "Дархостҳои мағозаҳо", en: "Store applications" },
    st_pending: { ru: "На проверке", tg: "Дар санҷиш", en: "Under review" },
    st_approved: { ru: "Одобрен", tg: "Тасдиқ шуд", en: "Approved" },
    st_rejected: { ru: "Отклонён", tg: "Рад шуд", en: "Rejected" },
    st_blocked: { ru: "Заблокирован", tg: "Масдуд шуд", en: "Blocked" },
    all: { ru: "Все", tg: "Ҳама", en: "All" },
    empty: { ru: "Нет магазинов.", tg: "Мағозаҳо нест.", en: "No stores." },
    f_category: { ru: "Категория", tg: "Категория", en: "Category" },
    f_owner: { ru: "Владелец", tg: "Соҳиб", en: "Owner" },
    f_phone: { ru: "Телефон", tg: "Телефон", en: "Phone" },
    f_email: { ru: "Электронная почта", tg: "Почтаи электронӣ", en: "Email" },
    f_address: { ru: "Адрес", tg: "Суроға", en: "Address" },
    f_desc: { ru: "Описание", tg: "Тавсиф", en: "Description" },
    reason: { ru: "Причина", tg: "Сабаб", en: "Reason" },
    date: { ru: "Дата", tg: "Сана", en: "Date" },
    approve: { ru: "Одобрить", tg: "Тасдиқ кардан", en: "Approve" },
    reject: { ru: "Отклонить", tg: "Рад кардан", en: "Reject" },
    block: { ru: "Заблокировать", tg: "Масдуд кардан", en: "Block" },
    unblock: { ru: "Разблокировать", tg: "Боз кардан", en: "Unblock" },
    reason_prompt: {
      ru: "Укажите причину (необязательно)",
      tg: "Сабабро нависед (ихтиёрӣ)",
      en: "Enter a reason (optional)"
    },
    err: {
      ru: "Не удалось выполнить действие.",
      tg: "Амалро иҷро кардан имкон надод.",
      en: "The action could not be completed."
    }
  };

  var lang = "ru";
  var ctx = null;
  var stores = [];
  var filter = "pending";

  function t(key) {
    var e = T[key];
    return (e && (e[lang] || e.ru)) || key;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function box() { return document.getElementById("appExtra"); }

  function count(f) {
    if (f === "all") return stores.length;
    return stores.filter(function (s) { return s.status === f; }).length;
  }

  function line(label, value) {
    if (!value) return "";
    return "<p><b>" + label + ":</b> " + esc(value) + "</p>";
  }

  function btn(act, cls, label, id) {
    return '<button type="button" class="btn-sm ' + cls + '" data-act="' + act +
      '" data-id="' + id + '">' + label + "</button>";
  }

  function buttons(s) {
    var b = "";
    if (s.status === "pending") {
      b = btn("approve", "ok", t("approve"), s.id) + btn("reject", "danger", t("reject"), s.id);
    } else if (s.status === "approved") {
      b = btn("block", "danger", t("block"), s.id);
    } else if (s.status === "rejected") {
      b = btn("approve", "ok", t("approve"), s.id);
    } else if (s.status === "blocked") {
      b = btn("approve", "ok", t("unblock"), s.id);
    }
    return '<div class="btn-row">' + b + "</div>";
  }

  function card(s) {
    return '<div class="store-card"><h3>' + esc(s.name) + "</h3>" +
      '<p><span class="badge ' + esc(s.status) + '">' + t("st_" + s.status) + "</span></p>" +
      line(t("f_category"), s.category) +
      line(t("f_owner"), s.owner_name) +
      line(t("f_phone"), s.phone) +
      line(t("f_email"), s.email) +
      line(t("f_address"), s.address) +
      line(t("f_desc"), s.description) +
      line(t("reason"), s.rejection_reason) +
      line(t("date"), (s.created_at || "").slice(0, 10)) +
      buttons(s) + "</div>";
  }

  function render() {
    var c = box();
    if (!c || !ctx) return;

    var list = stores.filter(function (s) { return filter === "all" || s.status === filter; });

    var opts = ["pending", "approved", "rejected", "blocked", "all"].map(function (f) {
      var label = f === "all" ? t("all") : t("st_" + f);
      return '<option value="' + f + '"' + (f === filter ? " selected" : "") + ">" +
        label + " (" + count(f) + ")</option>";
    }).join("");

    var html = '<div class="section-title">' + t("stores_title") + "</div>" +
      '<select id="aFilter">' + opts + "</select>";

    if (!list.length) {
      html += '<p class="muted" style="margin-top:14px">' + t("empty") + "</p>";
    }
    list.forEach(function (s) { html += card(s); });

    c.innerHTML = html;
    c.onclick = onClick;
    c.onchange = onChange;
  }

  function onChange(e) {
    if (e.target && e.target.id === "aFilter") {
      filter = e.target.value;
      render();
    }
  }

  function onClick(e) {
    var b = e.target && e.target.closest ? e.target.closest("button[data-act]") : null;
    if (!b || !ctx) return;

    var id = Number(b.getAttribute("data-id"));
    var act = b.getAttribute("data-act");
    var status = act === "approve" ? "approved" : (act === "reject" ? "rejected" : "blocked");
    var reason = null;

    if (status !== "approved") {
      reason = window.prompt(t("reason_prompt"));
      if (reason === null) return;
    }

    b.disabled = true;
    ctx.db.rpc("review_store", { p_store_id: id, p_status: status, p_reason: reason })
      .then(function (res) {
        if (res.error) {
          window.alert(t("err"));
          b.disabled = false;
          return;
        }
        load();
      })
      .catch(function () {
        window.alert(t("err"));
        b.disabled = false;
      });
  }

  function load() {
    ctx.db.from("stores").select("*").order("created_at", { ascending: false })
      .then(function (res) {
        stores = res.data || [];
        render();
      })
      .catch(function () { render(); });
  }

  document.addEventListener("ravon:ready", function (e) {
    ctx = e.detail;
    lang = e.detail.lang || "ru";
    load();
  });

  document.addEventListener("ravon:lang", function (e) {
    lang = e.detail.lang;
    render();
  });

  document.addEventListener("ravon:signout", function () {
    ctx = null;
    stores = [];
    var c = box();
    if (c) c.innerHTML = "";
  });
})();
