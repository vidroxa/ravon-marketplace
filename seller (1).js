(function () {
  "use strict";

  if (!window.RAVON_APP || window.RAVON_APP.role !== "seller") return;

  var T = {
    store_title: { ru: "Мой магазин", tg: "Мағозаи ман", en: "My store" },
    status_label: { ru: "Статус", tg: "Ҳолат", en: "Status" },
    st_pending: { ru: "На проверке", tg: "Дар санҷиш", en: "Under review" },
    st_approved: { ru: "Одобрен", tg: "Тасдиқ шуд", en: "Approved" },
    st_rejected: { ru: "Отклонён", tg: "Рад шуд", en: "Rejected" },
    st_blocked: { ru: "Заблокирован", tg: "Масдуд шуд", en: "Blocked" },
    reason: { ru: "Причина", tg: "Сабаб", en: "Reason" },
    pending_hint: {
      ru: "Администратор проверит магазин. После одобрения вы сможете добавлять товары.",
      tg: "Администратор мағозаро месанҷад. Баъд аз тасдиқ шумо метавонед мол илова кунед.",
      en: "The administrator will review your store. After approval you will be able to add products."
    },
    approved_hint: {
      ru: "Магазин одобрен. Раздел товаров появится на следующем этапе.",
      tg: "Мағоза тасдиқ шуд. Бахши молҳо дар марҳилаи оянда пайдо мешавад.",
      en: "Your store is approved. The products section will appear in the next stage."
    },
    rejected_hint: {
      ru: "Магазин отклонён. Исправьте данные ниже и обратитесь в поддержку.",
      tg: "Мағоза рад шуд. Маълумотро дар поён ислоҳ кунед ва ба дастгирӣ муроҷиат кунед.",
      en: "The store was rejected. Fix the details below and contact support."
    },
    blocked_hint: {
      ru: "Магазин заблокирован. Обратитесь в поддержку.",
      tg: "Мағоза масдуд шудааст. Ба дастгирӣ муроҷиат кунед.",
      en: "Your store is blocked. Contact support."
    },
    f_name: { ru: "Название магазина", tg: "Номи мағоза", en: "Store name" },
    f_owner: { ru: "Имя владельца", tg: "Номи соҳиб", en: "Owner name" },
    f_phone: { ru: "Телефон", tg: "Телефон", en: "Phone" },
    f_email: { ru: "Электронная почта", tg: "Почтаи электронӣ", en: "Email" },
    f_category: { ru: "Категория", tg: "Категория", en: "Category" },
    f_address: { ru: "Адрес", tg: "Суроға", en: "Address" },
    f_desc: { ru: "Описание", tg: "Тавсиф", en: "Description" },
    create_btn: { ru: "Отправить на проверку", tg: "Барои санҷиш фиристодан", en: "Submit for review" },
    save_btn: { ru: "Сохранить изменения", tg: "Тағйиротро захира кардан", en: "Save changes" },
    saved: { ru: "Сохранено.", tg: "Захира шуд.", en: "Saved." },
    created: {
      ru: "Магазин отправлен на проверку администратору.",
      tg: "Мағоза барои санҷиш ба администратор фиристода шуд.",
      en: "The store was sent to the administrator for review."
    },
    need_fields: {
      ru: "Заполните название, телефон и адрес.",
      tg: "Ном, телефон ва суроғаро пур кунед.",
      en: "Fill in the store name, phone and address."
    },
    err: {
      ru: "Не удалось сохранить. Попробуйте ещё раз.",
      tg: "Захира кардан имкон надод. Бори дигар кӯшиш кунед.",
      en: "Could not save. Please try again."
    }
  };

  var lang = "ru";
  var ctx = null;
  var store = null;
  var categories = [];

  // Рӯйхати категорияҳо (агар аз база нахонда шавад, ин истифода мешавад)
  var CATS = [
    { ru: "Продукты питания", tg: "Маҳсулоти хӯрокворӣ", en: "Groceries" },
    { ru: "Рестораны", tg: "Тарабхонаҳо", en: "Restaurants" },
    { ru: "Кафе", tg: "Қаҳвахонаҳо", en: "Cafes" },
    { ru: "Аптеки", tg: "Дорухонаҳо", en: "Pharmacies" },
    { ru: "Электроника", tg: "Электроника", en: "Electronics" },
    { ru: "Одежда", tg: "Либос", en: "Clothing" },
    { ru: "Обувь", tg: "Пойафзол", en: "Footwear" },
    { ru: "Косметика", tg: "Косметика", en: "Cosmetics" },
    { ru: "Бытовые товары", tg: "Молҳои рӯзгор", en: "Household goods" },
    { ru: "Другие товары", tg: "Дигар молҳо", en: "Other goods" }
  ];

  function catLabel(name) {
    for (var i = 0; i < CATS.length; i++) {
      if (CATS[i].ru === name) return CATS[i][lang] || CATS[i].ru;
    }
    return name;
  }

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
  function el(id) { return document.getElementById(id); }

  function showMsg(node, text, type) {
    if (!node) return;
    node.textContent = text;
    node.className = "msg " + type;
  }

  function readForm() {
    if (!el("sName")) return null;
    return {
      name: el("sName").value,
      owner_name: el("sOwner").value,
      phone: el("sPhone").value,
      email: el("sEmail").value,
      category: el("sCategory").value,
      address: el("sAddress").value,
      description: el("sDesc").value
    };
  }

  function render() {
    var c = box();
    if (!c || !ctx) return;

    var draft = readForm();
    var html = '<div class="section-title">' + t("store_title") + "</div>";

    if (store) {
      html += '<div class="store-card"><h3>' + esc(store.name) + "</h3>" +
        "<p>" + t("status_label") + ': <span class="badge ' + esc(store.status) + '">' +
        t("st_" + store.status) + "</span></p>";
      if (store.rejection_reason && (store.status === "rejected" || store.status === "blocked")) {
        html += "<p>" + t("reason") + ": " + esc(store.rejection_reason) + "</p>";
      }
      html += '<p class="muted">' + t(store.status + "_hint") + "</p></div>";
    }

    if (!store || store.status !== "blocked") {
      var curCat = (draft && draft.category) || (store && store.category) || "";
      var names = categories.slice();
      if (curCat && names.indexOf(curCat) === -1) names.push(curCat);
      var opts = names.map(function (n) {
        return '<option value="' + esc(n) + '">' + esc(catLabel(n)) + "</option>";
      }).join("");

      html += '<div class="store-card">' +
        '<label for="sName">' + t("f_name") + '</label><input id="sName" type="text">' +
        '<label for="sOwner">' + t("f_owner") + '</label><input id="sOwner" type="text">' +
        '<label for="sPhone">' + t("f_phone") + '</label><input id="sPhone" type="tel" inputmode="tel">' +
        '<label for="sEmail">' + t("f_email") + '</label><input id="sEmail" type="email" inputmode="email">' +
        '<label for="sCategory">' + t("f_category") + '</label><select id="sCategory">' + opts + "</select>" +
        '<label for="sAddress">' + t("f_address") + '</label><input id="sAddress" type="text">' +
        '<label for="sDesc">' + t("f_desc") + '</label><textarea id="sDesc"></textarea>' +
        '<button class="btn" id="sSave" type="button">' + t(store ? "save_btn" : "create_btn") + "</button>" +
        '<div id="sMsg" class="msg"></div></div>';
    }

    c.innerHTML = html;

    if (el("sName")) {
      var src = draft;
      if (!src) {
        if (store) {
          src = {
            name: store.name, owner_name: store.owner_name, phone: store.phone,
            email: store.email, category: store.category, address: store.address,
            description: store.description
          };
        } else {
          src = {
            name: "",
            owner_name: (ctx.profile && ctx.profile.full_name) || "",
            phone: (ctx.profile && ctx.profile.phone) || "",
            email: ctx.user.email || "",
            category: "",
            address: "",
            description: ""
          };
        }
      }
      el("sName").value = src.name || "";
      el("sOwner").value = src.owner_name || "";
      el("sPhone").value = src.phone || "";
      el("sEmail").value = src.email || "";
      el("sAddress").value = src.address || "";
      el("sDesc").value = src.description || "";
      if (src.category) el("sCategory").value = src.category;
      el("sSave").onclick = save;
    }
  }

  function save() {
    var f = readForm();
    if (!f) return;
    var msg = el("sMsg");

    if (!f.name.trim() || !f.phone.trim() || !f.address.trim()) {
      showMsg(msg, t("need_fields"), "err");
      return;
    }

    var btn = el("sSave");
    btn.disabled = true;

    var data = {
      name: f.name.trim(),
      owner_name: f.owner_name.trim(),
      phone: f.phone.trim(),
      email: f.email.trim(),
      category: f.category,
      address: f.address.trim(),
      description: f.description.trim()
    };

    var q;
    if (store) {
      q = ctx.db.from("stores").update(data).eq("id", store.id);
    } else {
      q = ctx.db.from("stores").insert(Object.assign({ owner_id: ctx.user.id, status: "pending" }, data));
    }

    q.select().maybeSingle().then(function (res) {
      if (res.error || !res.data) {
        var detail = res.error ? " (" + (res.error.message || res.error.code || "") + ")" : "";
        render();
        showMsg(el("sMsg"), t("err") + detail, "err");
        return;
      }
      var wasNew = !store;
      store = res.data;
      render();
      showMsg(el("sMsg"), t(wasNew ? "created" : "saved"), "ok");
    }).catch(function () {
      render();
      showMsg(el("sMsg"), t("err"), "err");
    });
  }

  function load() {
    var c = box();
    if (c) c.innerHTML = '<div class="muted" style="margin-top:16px">...</div>';

    Promise.all([
      ctx.db.from("stores").select("*").eq("owner_id", ctx.user.id).maybeSingle(),
      ctx.db.from("categories").select("name").eq("is_active", true).order("sort_order")
    ]).then(function (r) {
      store = r[0].data || null;
      categories = (r[1].data || []).map(function (x) { return x.name; });
      if (!categories.length) {
        categories = CATS.map(function (c) { return c.ru; });
      }
      render();
    }).catch(function () {
      render();
    });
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
    store = null;
    var c = box();
    if (c) c.innerHTML = "";
  });
})();
