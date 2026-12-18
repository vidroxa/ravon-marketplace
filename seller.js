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
      ru: "Магазин одобрен. Ниже можно добавлять товары.",
      tg: "Мағоза тасдиқ шуд. Дар поён метавонед мол илова кунед.",
      en: "Your store is approved. You can add products below."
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
    },
    logo_title: { ru: "Логотип магазина", tg: "Логотипи мағоза", en: "Store logo" },
    logo_btn: { ru: "Загрузить логотип", tg: "Логотипро боргирӣ кардан", en: "Upload logo" },
    logo_none: { ru: "Логотип не загружен", tg: "Логотип боргирӣ нашудааст", en: "No logo yet" },
    pick_photo: { ru: "Выберите фото.", tg: "Аввал акс интихоб кунед.", en: "Choose a photo first." },
    uploading: { ru: "Загрузка...", tg: "Боргирӣ шуда истодааст...", en: "Uploading..." },
    logo_ok: { ru: "Логотип сохранён.", tg: "Логотип захира шуд.", en: "Logo saved." },
    up_err: {
      ru: "Не удалось загрузить фото",
      tg: "Аксро боргирӣ кардан имкон надод",
      en: "Could not upload the photo"
    },
    prod_title: { ru: "Товары", tg: "Молҳо", en: "Products" },
    add_prod: { ru: "Добавить товар", tg: "Иловаи мол", en: "Add product" },
    p_name: { ru: "Название товара", tg: "Номи мол", en: "Product name" },
    p_price: { ru: "Цена (сомони)", tg: "Нарх (сомонӣ)", en: "Price (TJS)" },
    p_stock: { ru: "Остаток (шт.)", tg: "Боқимонда (адад)", en: "Stock (pcs)" },
    p_desc: { ru: "Описание", tg: "Тавсиф", en: "Description" },
    p_photo: { ru: "Фото товара", tg: "Акси мол", en: "Product photo" },
    p_need: {
      ru: "Укажите название и цену больше 0.",
      tg: "Ном ва нархи аз 0 зиёдро нависед.",
      en: "Enter a name and a price above 0."
    },
    p_added: { ru: "Товар добавлен.", tg: "Мол илова шуд.", en: "Product added." },
    p_empty: { ru: "Товаров пока нет.", tg: "Ҳоло мол нест.", en: "No products yet." },
    p_save: { ru: "Сохранить", tg: "Захира", en: "Save" },
    p_hide: { ru: "Скрыть", tg: "Пинҳон кардан", en: "Hide" },
    p_show: { ru: "Показать", tg: "Нишон додан", en: "Show" },
    p_del: { ru: "Удалить", tg: "Нест кардан", en: "Delete" },
    p_hidden: { ru: "Скрыт", tg: "Пинҳон", en: "Hidden" },
    p_confirm: { ru: "Удалить этот товар?", tg: "Ин молро нест мекунед?", en: "Delete this product?" },
    p_photo_btn: { ru: "Сменить фото", tg: "Иваз кардани акс", en: "Change photo" }
  };

  var lang = "ru";
  var ctx = null;
  var store = null;
  var categories = [];
  var products = [];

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

  function errText(error) {
    if (!error) return "";
    return " (" + (error.message || error.error || error.code || "") + ")";
  }

  // ---------- Сжатие и загрузка фото ----------

  function compressImage(file, maxSize, cb) {
    var url = null;
    try {
      url = URL.createObjectURL(file);
    } catch (e) {
      cb(e);
      return;
    }
    var img = new Image();
    img.onload = function () {
      var w = img.width;
      var h = img.height;
      if (!w || !h) { URL.revokeObjectURL(url); cb(new Error("bad image")); return; }
      var k = Math.min(1, maxSize / Math.max(w, h));
      var cw = Math.round(w * k);
      var ch = Math.round(h * k);
      var canvas = document.createElement("canvas");
      canvas.width = cw;
      canvas.height = ch;
      var g = canvas.getContext("2d");
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, cw, ch);
      g.drawImage(img, 0, 0, cw, ch);
      URL.revokeObjectURL(url);
      canvas.toBlob(function (blob) {
        if (!blob) { cb(new Error("compress failed")); return; }
        cb(null, blob);
      }, "image/jpeg", 0.82);
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      cb(new Error("cannot read image"));
    };
    img.src = url;
  }

  function uploadImage(file, prefix, maxSize, cb) {
    compressImage(file, maxSize, function (err, blob) {
      if (err) { cb(err); return; }
      var name = prefix + "-" + Date.now() + "-" + Math.floor(Math.random() * 100000) + ".jpg";
      var path = ctx.user.id + "/" + name;
      ctx.db.storage.from("images").upload(path, blob, {
        contentType: "image/jpeg",
        upsert: false
      }).then(function (res) {
        if (res.error) { cb(res.error); return; }
        var pub = ctx.db.storage.from("images").getPublicUrl(path);
        cb(null, pub.data.publicUrl);
      }).catch(function (e) { cb(e); });
    });
  }

  // ---------- Форма магазина ----------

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

  function logoHtml() {
    var h = '<div class="section-title">' + t("logo_title") + "</div>" +
      '<div class="store-card">';
    if (store.image_url) {
      h += '<img src="' + esc(store.image_url) + '" alt="" ' +
        'style="width:96px;height:96px;object-fit:cover;border-radius:12px;display:block;margin-bottom:10px">';
    } else {
      h += '<p class="muted">' + t("logo_none") + "</p>";
    }
    h += '<input id="sLogoFile" type="file" accept="image/*">' +
      '<button class="btn" id="sLogoBtn" type="button" style="margin-top:10px">' + t("logo_btn") + "</button>" +
      '<div id="sLogoMsg" class="msg"></div></div>';
    return h;
  }

  function productFormHtml() {
    return '<div class="section-title">' + t("prod_title") + "</div>" +
      '<div class="store-card">' +
      '<label for="pName">' + t("p_name") + '</label><input id="pName" type="text">' +
      '<label for="pPrice">' + t("p_price") + '</label><input id="pPrice" type="number" inputmode="decimal" min="0" step="0.01">' +
      '<label for="pStock">' + t("p_stock") + '</label><input id="pStock" type="number" inputmode="numeric" min="0" step="1" value="1">' +
      '<label for="pDesc">' + t("p_desc") + '</label><textarea id="pDesc"></textarea>' +
      '<label for="pFile">' + t("p_photo") + '</label><input id="pFile" type="file" accept="image/*">' +
      '<button class="btn" id="pAdd" type="button" style="margin-top:10px">' + t("add_prod") + "</button>" +
      '<div id="pMsg" class="msg"></div></div>' +
      '<div id="pList"></div>';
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

    if (store && store.status !== "blocked") {
      html += logoHtml();
    }

    if (store && store.status === "approved") {
      html += productFormHtml();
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

    if (el("sLogoBtn")) el("sLogoBtn").onclick = saveLogo;

    if (el("pAdd")) {
      el("pAdd").onclick = addProduct;
      renderList();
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
        render();
        showMsg(el("sMsg"), t("err") + errText(res.error), "err");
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

  // ---------- Логотип ----------

  function saveLogo() {
    var msg = el("sLogoMsg");
    var inp = el("sLogoFile");
    if (!inp || !inp.files || !inp.files[0]) {
      showMsg(msg, t("pick_photo"), "err");
      return;
    }
    el("sLogoBtn").disabled = true;
    showMsg(msg, t("uploading"), "ok");

    uploadImage(inp.files[0], "logo", 600, function (err, url) {
      if (err) {
        el("sLogoBtn").disabled = false;
        showMsg(el("sLogoMsg"), t("up_err") + errText(err), "err");
        return;
      }
      ctx.db.from("stores").update({ image_url: url }).eq("id", store.id)
        .select().maybeSingle().then(function (res) {
          if (res.error || !res.data) {
            el("sLogoBtn").disabled = false;
            showMsg(el("sLogoMsg"), t("err") + errText(res.error), "err");
            return;
          }
          store = res.data;
          render();
          showMsg(el("sLogoMsg"), t("logo_ok"), "ok");
        });
    });
  }

  // ---------- Товары ----------

  function loadProducts(done) {
    if (!store || store.status !== "approved") {
      products = [];
      done();
      return;
    }
    ctx.db.from("products").select("*").eq("store_id", store.id)
      .order("created_at", { ascending: false }).then(function (res) {
        products = (res.data || []);
        done();
      }).catch(function () {
        products = [];
        done();
      });
  }

  function renderList() {
    var box2 = el("pList");
    if (!box2) return;
    if (!products.length) {
      box2.innerHTML = '<p class="muted">' + t("p_empty") + "</p>";
      return;
    }
    var h = "";
    products.forEach(function (p) {
      var img = p.image_url
        ? '<img src="' + esc(p.image_url) + '" alt="" style="width:72px;height:72px;object-fit:cover;border-radius:10px;flex:none">'
        : '<div style="width:72px;height:72px;border-radius:10px;background:#e5e7eb;flex:none"></div>';
      h += '<div class="store-card" data-id="' + esc(p.id) + '">' +
        '<div style="display:flex;gap:10px;align-items:center">' + img +
        '<div style="min-width:0"><h3 style="margin:0">' + esc(p.name) + "</h3>" +
        (p.is_active ? "" : '<span class="badge rejected">' + t("p_hidden") + "</span>") +
        "</div></div>" +
        '<label>' + t("p_price") + '</label><input type="number" inputmode="decimal" min="0" step="0.01" data-f="price" value="' + esc(p.price) + '">' +
        '<label>' + t("p_stock") + '</label><input type="number" inputmode="numeric" min="0" step="1" data-f="stock" value="' + esc(p.stock) + '">' +
        '<label>' + t("p_photo_btn") + '</label><input type="file" accept="image/*" data-f="photo">' +
        '<button class="btn" type="button" data-act="save" style="margin-top:10px">' + t("p_save") + "</button> " +
        '<button class="btn" type="button" data-act="toggle" style="margin-top:10px">' + (p.is_active ? t("p_hide") : t("p_show")) + "</button> " +
        '<button class="btn" type="button" data-act="del" style="margin-top:10px">' + t("p_del") + "</button>" +
        '<div class="msg" data-f="msg"></div></div>';
    });
    box2.innerHTML = h;
  }

  function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
      if (String(products[i].id) === String(id)) return products[i];
    }
    return null;
  }

  function replaceProduct(row) {
    for (var i = 0; i < products.length; i++) {
      if (String(products[i].id) === String(row.id)) { products[i] = row; return; }
    }
  }

  function addProduct() {
    var msg = el("pMsg");
    var name = el("pName").value.trim();
    var price = parseFloat(String(el("pPrice").value).replace(",", "."));
    var stock = parseInt(el("pStock").value, 10);
    if (isNaN(stock) || stock < 0) stock = 0;

    if (!name || isNaN(price) || price <= 0) {
      showMsg(msg, t("p_need"), "err");
      return;
    }

    var btn = el("pAdd");
    btn.disabled = true;
    showMsg(msg, t("uploading"), "ok");

    var file = el("pFile").files && el("pFile").files[0];

    function insertRow(imageUrl) {
      ctx.db.from("products").insert({
        store_id: store.id,
        name: name,
        description: el("pDesc").value.trim(),
        price: Math.round(price * 100) / 100,
        stock: stock,
        image_url: imageUrl || null,
        is_active: true
      }).select().maybeSingle().then(function (res) {
        btn.disabled = false;
        if (res.error || !res.data) {
          showMsg(el("pMsg"), t("err") + errText(res.error), "err");
          return;
        }
        products.unshift(res.data);
        el("pName").value = "";
        el("pPrice").value = "";
        el("pStock").value = "1";
        el("pDesc").value = "";
        el("pFile").value = "";
        renderList();
        showMsg(el("pMsg"), t("p_added"), "ok");
      }).catch(function () {
        btn.disabled = false;
        showMsg(el("pMsg"), t("err"), "err");
      });
    }

    if (file) {
      uploadImage(file, "p", 1000, function (err, url) {
        if (err) {
          btn.disabled = false;
          showMsg(el("pMsg"), t("up_err") + errText(err), "err");
          return;
        }
        insertRow(url);
      });
    } else {
      insertRow(null);
    }
  }

  function onListClick(e) {
    var target = e.target;
    var act = target && target.getAttribute && target.getAttribute("data-act");
    if (!act) return;
    var card = target.closest ? target.closest("[data-id]") : null;
    if (!card) return;
    var p = findProduct(card.getAttribute("data-id"));
    if (!p) return;
    var msg = card.querySelector('[data-f="msg"]');

    if (act === "del") {
      if (!window.confirm(t("p_confirm"))) return;
      ctx.db.from("products").delete().eq("id", p.id).then(function (res) {
        if (res.error) { showMsg(msg, t("err") + errText(res.error), "err"); return; }
        products = products.filter(function (x) { return String(x.id) !== String(p.id); });
        renderList();
      });
      return;
    }

    if (act === "toggle") {
      ctx.db.from("products").update({ is_active: !p.is_active }).eq("id", p.id)
        .select().maybeSingle().then(function (res) {
          if (res.error || !res.data) { showMsg(msg, t("err") + errText(res.error), "err"); return; }
          replaceProduct(res.data);
          renderList();
        });
      return;
    }

    if (act === "save") {
      var price = parseFloat(String(card.querySelector('[data-f="price"]').value).replace(",", "."));
      var stock = parseInt(card.querySelector('[data-f="stock"]').value, 10);
      if (isNaN(price) || price <= 0) { showMsg(msg, t("p_need"), "err"); return; }
      if (isNaN(stock) || stock < 0) stock = 0;
      var fileInp = card.querySelector('[data-f="photo"]');
      var file = fileInp && fileInp.files && fileInp.files[0];
      target.disabled = true;
      showMsg(msg, t("uploading"), "ok");

      var doUpdate = function (imageUrl) {
        var upd = { price: Math.round(price * 100) / 100, stock: stock };
        if (imageUrl) upd.image_url = imageUrl;
        ctx.db.from("products").update(upd).eq("id", p.id)
          .select().maybeSingle().then(function (res) {
            if (res.error || !res.data) {
              target.disabled = false;
              showMsg(msg, t("err") + errText(res.error), "err");
              return;
            }
            replaceProduct(res.data);
            renderList();
            var again = el("pList") && el("pList").querySelector('[data-id="' + p.id + '"] [data-f="msg"]');
            showMsg(again, t("saved"), "ok");
          });
      };

      if (file) {
        uploadImage(file, "p", 1000, function (err, url) {
          if (err) {
            target.disabled = false;
            showMsg(msg, t("up_err") + errText(err), "err");
            return;
          }
          doUpdate(url);
        });
      } else {
        doUpdate(null);
      }
    }
  }

  // ---------- Загрузка данных ----------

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
        categories = CATS.map(function (x) { return x.ru; });
      }
      loadProducts(render);
    }).catch(function () {
      render();
    });
  }

  document.addEventListener("click", onListClick);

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
    products = [];
    var c = box();
    if (c) c.innerHTML = "";
  });
})();
