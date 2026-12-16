(function () {
  "use strict";

  var APP = window.RAVON_APP || {};
  var ROLE = APP.role;

  // Настройки проекта (эти ключи публичные, их можно хранить в браузере)
  var SUPABASE_URL = "https://uxscrdewaluxfuaniqrc.supabase.co";
  var SUPABASE_KEY = "sb_publishable_tbL55uFCfsa4XTxiH6dvOQ_zkhEPlMJ";

  var db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  // ---------- Тексты на трёх языках: ru, tg, en ----------
  var T = {
    app_customer: { ru: "RAVON Покупатель", tg: "RAVON Харидор", en: "RAVON Buyer" },
    app_seller: { ru: "RAVON Продавец", tg: "RAVON Фурӯшанда", en: "RAVON Seller" },
    app_courier: { ru: "RAVON Курьер", tg: "RAVON Курьер", en: "RAVON Courier" },
    app_admin: { ru: "RAVON Admin", tg: "RAVON Admin", en: "RAVON Admin" },

    role_customer: { ru: "Покупатель", tg: "Харидор", en: "Buyer" },
    role_seller: { ru: "Продавец", tg: "Фурӯшанда", en: "Seller" },
    role_courier: { ru: "Курьер", tg: "Курьер", en: "Courier" },
    role_admin: { ru: "Администратор", tg: "Администратор", en: "Administrator" },

    note_customer: {
      ru: "Вы вошли как покупатель. Каталог, корзина и заказы появятся на следующих этапах.",
      tg: "Шумо ҳамчун харидор ворид шудед. Феҳрист, сабад ва фармоишҳо дар марҳилаҳои оянда пайдо мешаванд.",
      en: "You are signed in as a buyer. The catalog, cart and orders will appear in the next stages."
    },
    note_seller: {
      ru: "Вы вошли как продавец. Заполните данные магазина ниже. После одобрения администратором вы сможете добавлять товары.",
      tg: "Шумо ҳамчун фурӯшанда ворид шудед. Маълумоти мағозаро дар поён пур кунед. Баъд аз тасдиқи администратор шумо метавонед мол илова кунед.",
      en: "You are signed in as a seller. Fill in your store details below. After administrator approval you will be able to add products."
    },
    note_courier: {
      ru: "Вы вошли как курьер. После одобрения администратором вы сможете принимать заказы и видеть маршрут на карте. Эти разделы появятся на следующих этапах.",
      tg: "Шумо ҳамчун курьер ворид шудед. Баъд аз тасдиқи администратор шумо метавонед фармоишҳоро қабул кунед ва масири харитаро бинед. Ин бахшҳо дар марҳилаҳои оянда пайдо мешаванд.",
      en: "You are signed in as a courier. After administrator approval you will be able to accept orders and see the route on the map. These sections will appear in the next stages."
    },
    note_admin: {
      ru: "Вы вошли как администратор RAVON. Ниже заявки магазинов на проверку.",
      tg: "Шумо ҳамчун администратори RAVON ворид шудед. Дар поён дархостҳои мағозаҳо барои санҷиш мебошанд.",
      en: "You are signed in as a RAVON administrator. Below are store applications waiting for review."
    },

    tab_login: { ru: "Вход", tg: "Ворид шудан", en: "Sign in" },
    tab_signup: { ru: "Регистрация", tg: "Сабти ном", en: "Sign up" },
    lbl_email: { ru: "Электронная почта", tg: "Почтаи электронӣ", en: "Email" },
    lbl_password: { ru: "Пароль", tg: "Парол", en: "Password" },
    lbl_password_new: { ru: "Пароль (минимум 6 символов)", tg: "Парол (на камтар аз 6 аломат)", en: "Password (at least 6 characters)" },
    lbl_name: { ru: "Имя и фамилия", tg: "Ном ва насаб", en: "Full name" },
    lbl_phone: { ru: "Номер телефона", tg: "Рақами телефон", en: "Phone number" },
    btn_login: { ru: "Войти", tg: "Ворид шудан", en: "Sign in" },
    btn_login_busy: { ru: "Входим...", tg: "Ворид мешавем...", en: "Signing in..." },
    btn_signup: { ru: "Зарегистрироваться", tg: "Сабти ном", en: "Sign up" },
    btn_signup_busy: { ru: "Регистрируем...", tg: "Сабт мекунем...", en: "Signing up..." },
    btn_logout: { ru: "Выйти из аккаунта", tg: "Аз ҳисоб баромадан", en: "Sign out" },
    signup_as: { ru: "Регистрация:", tg: "Сабти ном:", en: "Registering as:" },

    stat_customers: { ru: "Покупатели", tg: "Харидорон", en: "Buyers" },
    stat_sellers: { ru: "Продавцы", tg: "Фурӯшандагон", en: "Sellers" },
    stat_couriers: { ru: "Курьеры", tg: "Курьерҳо", en: "Couriers" },
    stat_admins: { ru: "Администраторы", tg: "Администраторон", en: "Administrators" },
    no_name: { ru: "Без имени", tg: "Бе ном", en: "No name" },

    err_credentials: { ru: "Неверный email или пароль.", tg: "Email ё парол нодуруст аст.", en: "Wrong email or password." },
    err_exists: {
      ru: "Этот email уже зарегистрирован. Попробуйте войти. Один email можно использовать только для одной роли.",
      tg: "Ин email аллакай сабт шудааст. Ворид шуданро кӯшиш кунед. Як email танҳо барои як нақш истифода мешавад.",
      en: "This email is already registered. Try signing in. One email can be used for one role only."
    },
    err_password: { ru: "Пароль должен содержать минимум 6 символов.", tg: "Парол бояд на камтар аз 6 аломат дошта бошад.", en: "Password must be at least 6 characters." },
    err_confirm: {
      ru: "Подтвердите email по ссылке из письма и войдите снова.",
      tg: "Email-ро тавассути пайванди мактуб тасдиқ кунед ва дубора ворид шавед.",
      en: "Confirm your email using the link in the message and sign in again."
    },
    err_rate: {
      ru: "Слишком много попыток. Подождите немного и повторите.",
      tg: "Кӯшишҳо хеле зиёданд. Андаке интизор шавед ва такрор кунед.",
      en: "Too many attempts. Wait a little and try again."
    },
    err_email: { ru: "Проверьте правильность email.", tg: "Дурустии email-ро санҷед.", en: "Check that the email is correct." },
    err_network: {
      ru: "Нет соединения с интернетом. Повторите позже.",
      tg: "Пайвастшавӣ ба интернет нест. Баъдтар такрор кунед.",
      en: "No internet connection. Try again later."
    },
    err_generic: { ru: "Произошла ошибка. Попробуйте ещё раз.", tg: "Хатогӣ рух дод. Бори дигар кӯшиш кунед.", en: "An error occurred. Please try again." },
    err_name: { ru: "Укажите имя и фамилию.", tg: "Ном ва насабро ворид кунед.", en: "Enter your full name." },
    err_phone: { ru: "Укажите правильный номер телефона.", tg: "Рақами телефони дурустро ворид кунед.", en: "Enter a valid phone number." },
    err_role_mismatch: {
      ru: "Этот аккаунт зарегистрирован как «{role}». Откройте приложение «{app}».",
      tg: "Ин ҳисоб ҳамчун «{role}» сабт шудааст. Барномаи «{app}»-ро кушоед.",
      en: "This account is registered as “{role}”. Open the “{app}” app."
    },
    err_no_role: {
      ru: "Для этого аккаунта роль не назначена. Обратитесь в поддержку.",
      tg: "Барои ин ҳисоб нақш таъин нашудааст. Ба дастгирӣ муроҷиат кунед.",
      en: "No role is assigned to this account. Contact support."
    },
    err_profile: {
      ru: "Не удалось загрузить профиль. Попробуйте позже.",
      tg: "Профилро бор кардан мумкин нашуд. Баъдтар кӯшиш кунед.",
      en: "Could not load the profile. Try again later."
    },
    ok_signup: {
      ru: "Аккаунт создан. Мы отправили письмо: подтвердите email и войдите.",
      tg: "Ҳисоб сохта шуд. Мо мактуб фиристодем: email-ро тасдиқ кунед ва ворид шавед.",
      en: "Account created. We sent an email: confirm it and sign in."
    }
  };

  var LANGS = ["ru", "tg", "en"];
  var lang = "ru";
  try {
    var saved = window.localStorage.getItem("ravon_lang");
    if (LANGS.indexOf(saved) !== -1) lang = saved;
  } catch (e) {}

  function t(key, vars) {
    var entry = T[key];
    var s = (entry && (entry[lang] || entry.ru)) || key;
    if (vars) {
      for (var k in vars) {
        if (Object.prototype.hasOwnProperty.call(vars, k)) {
          s = s.split("{" + k + "}").join(vars[k]);
        }
      }
    }
    return s;
  }

  // ---------- Разметка ----------
  var root = document.getElementById("app");

  var tabsHtml = APP.signup
    ? '<div class="tabs">' +
      '<button class="tab active" id="tabLogin" type="button" data-i18n="tab_login"></button>' +
      '<button class="tab" id="tabSignup" type="button" data-i18n="tab_signup"></button>' +
      "</div>"
    : "";

  var signupHtml = APP.signup
    ? '<form id="signupForm" class="hidden" autocomplete="on">' +
      '<div class="muted" id="suRoleLabel"></div>' +
      '<label for="suName" data-i18n="lbl_name"></label>' +
      '<input id="suName" type="text" autocomplete="name" required>' +
      '<label for="suPhone" data-i18n="lbl_phone"></label>' +
      '<input id="suPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+992 ..." required>' +
      '<label for="suEmail" data-i18n="lbl_email"></label>' +
      '<input id="suEmail" type="email" inputmode="email" autocomplete="email" required>' +
      '<label for="suPassword" data-i18n="lbl_password_new"></label>' +
      '<input id="suPassword" type="password" autocomplete="new-password" minlength="6" required>' +
      '<button class="btn" id="signupBtn" type="submit" data-i18n="btn_signup"></button>' +
      "</form>"
    : "";

  root.innerHTML =
    "<header>" +
    '<div class="langs">' +
    '<button type="button" data-lang="ru">RU</button>' +
    '<button type="button" data-lang="tg">TJ</button>' +
    '<button type="button" data-lang="en">EN</button>' +
    "</div>" +
    '<div class="logo">RAV<span>O</span>N</div>' +
    '<div class="tagline" id="appTitle"></div>' +
    "</header>" +
    "<main>" +
    '<div id="authScreen" class="card">' +
    tabsHtml +
    '<form id="loginForm" autocomplete="on">' +
    '<label for="loginEmail" data-i18n="lbl_email"></label>' +
    '<input id="loginEmail" type="email" inputmode="email" autocomplete="email" required>' +
    '<label for="loginPassword" data-i18n="lbl_password"></label>' +
    '<input id="loginPassword" type="password" autocomplete="current-password" required>' +
    '<button class="btn" id="loginBtn" type="submit" data-i18n="btn_login"></button>' +
    "</form>" +
    signupHtml +
    '<div id="authMsg" class="msg"></div>' +
    "</div>" +
    '<div id="profileScreen" class="card hidden">' +
    '<span class="role-badge" id="roleBadge"></span>' +
    '<h2 id="userName" style="margin-top:12px"></h2>' +
    '<div class="muted" id="userEmail"></div>' +
    '<div class="muted" id="userPhone"></div>' +
    '<div id="adminBox" class="hidden">' +
    '<div class="stats">' +
    '<div class="stat"><b id="cCustomers">0</b><span data-i18n="stat_customers"></span></div>' +
    '<div class="stat"><b id="cSellers">0</b><span data-i18n="stat_sellers"></span></div>' +
    '<div class="stat"><b id="cCouriers">0</b><span data-i18n="stat_couriers"></span></div>' +
    '<div class="stat"><b id="cAdmins">0</b><span data-i18n="stat_admins"></span></div>' +
    "</div></div>" +
    '<div class="note" id="roleNote"></div>' +
    '<div id="appExtra"></div>' +
    '<button class="btn secondary" id="logoutBtn" type="button" data-i18n="btn_logout"></button>' +
    '<div id="profileMsg" class="msg"></div>' +
    "</div>" +
    "</main>";

  function $(id) { return document.getElementById(id); }

  var profileView = null; // { role, hasName }

  function applyLang() {
    document.documentElement.lang = lang === "tg" ? "tg" : lang;
    var els = root.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = t(els[i].getAttribute("data-i18n"));
    }
    var title = t("app_" + ROLE);
    document.title = title;
    $("appTitle").textContent = title;

    var btns = root.querySelectorAll("[data-lang]");
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle("active", btns[j].getAttribute("data-lang") === lang);
    }

    if (APP.signup) {
      $("suRoleLabel").textContent = t("signup_as") + " " + t("role_" + ROLE);
    }

    if (profileView) {
      $("roleBadge").textContent = t("role_" + profileView.role);
      $("roleNote").textContent = t("note_" + profileView.role);
      if (!profileView.hasName) $("userName").textContent = t("no_name");
    }
  }

  function showMsg(el, text, type) {
    el.textContent = text;
    el.className = "msg " + type;
  }

  function clearMsg(el) {
    el.textContent = "";
    el.className = "msg";
  }

  var langButtons = root.querySelectorAll("[data-lang]");
  for (var b = 0; b < langButtons.length; b++) {
    langButtons[b].addEventListener("click", function () {
      lang = this.getAttribute("data-lang");
      try { window.localStorage.setItem("ravon_lang", lang); } catch (e) {}
      clearMsg($("authMsg"));
      clearMsg($("profileMsg"));
      applyLang();
      document.dispatchEvent(new CustomEvent("ravon:lang", { detail: { lang: lang } }));
    });
  }

  function translateError(err) {
    var m = (err && err.message ? err.message : "").toLowerCase();
    if (m.indexOf("invalid login credentials") !== -1) return t("err_credentials");
    if (m.indexOf("user already registered") !== -1) return t("err_exists");
    if (m.indexOf("password should be at least") !== -1) return t("err_password");
    if (m.indexOf("email not confirmed") !== -1) return t("err_confirm");
    if (m.indexOf("rate limit") !== -1 || m.indexOf("too many") !== -1) return t("err_rate");
    if (m.indexOf("unable to validate email") !== -1 || m.indexOf("invalid email") !== -1) return t("err_email");
    if (m.indexOf("failed to fetch") !== -1 || m.indexOf("network") !== -1) return t("err_network");
    return t("err_generic");
  }

  function setTab(name) {
    if (!APP.signup) return;
    var isLogin = name === "login";
    $("tabLogin").classList.toggle("active", isLogin);
    $("tabSignup").classList.toggle("active", !isLogin);
    $("loginForm").classList.toggle("hidden", !isLogin);
    $("signupForm").classList.toggle("hidden", isLogin);
    clearMsg($("authMsg"));
  }

  if (APP.signup) {
    $("tabLogin").addEventListener("click", function () { setTab("login"); });
    $("tabSignup").addEventListener("click", function () { setTab("signup"); });
  }

  // Вход
  $("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = $("loginBtn");
    btn.disabled = true;
    btn.textContent = t("btn_login_busy");
    clearMsg($("authMsg"));

    db.auth.signInWithPassword({
      email: $("loginEmail").value.trim(),
      password: $("loginPassword").value
    }).then(function (res) {
      btn.disabled = false;
      btn.textContent = t("btn_login");
      if (res.error) {
        showMsg($("authMsg"), translateError(res.error), "err");
        return;
      }
      showProfile();
    }).catch(function (err) {
      btn.disabled = false;
      btn.textContent = t("btn_login");
      showMsg($("authMsg"), translateError(err), "err");
    });
  });

  // Регистрация (только если приложение это разрешает)
  if (APP.signup) {
    $("signupForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = $("signupBtn");
      var name = $("suName").value.trim();
      var phone = $("suPhone").value.trim();
      var password = $("suPassword").value;

      if (name.length < 2) {
        showMsg($("authMsg"), t("err_name"), "err");
        return;
      }
      if (phone.replace(/[^0-9]/g, "").length < 9) {
        showMsg($("authMsg"), t("err_phone"), "err");
        return;
      }
      if (password.length < 6) {
        showMsg($("authMsg"), t("err_password"), "err");
        return;
      }

      btn.disabled = true;
      btn.textContent = t("btn_signup_busy");
      clearMsg($("authMsg"));

      db.auth.signUp({
        email: $("suEmail").value.trim(),
        password: password,
        options: {
          data: {
            full_name: name,
            phone: phone,
            role: ROLE
          }
        }
      }).then(function (res) {
        btn.disabled = false;
        btn.textContent = t("btn_signup");
        if (res.error) {
          showMsg($("authMsg"), translateError(res.error), "err");
          return;
        }
        if (!res.data.session) {
          setTab("login");
          showMsg($("authMsg"), t("ok_signup"), "ok");
          return;
        }
        showProfile();
      }).catch(function (err) {
        btn.disabled = false;
        btn.textContent = t("btn_signup");
        showMsg($("authMsg"), translateError(err), "err");
      });
    });
  }

  // Выход
  $("logoutBtn").addEventListener("click", function () {
    db.auth.signOut().then(function () {
      showAuth();
    });
  });

  function showAuth() {
    profileView = null;
    document.dispatchEvent(new CustomEvent("ravon:signout"));
    $("profileScreen").classList.add("hidden");
    $("authScreen").classList.remove("hidden");
    setTab("login");
  }

  function countRole(role, elId) {
    db.from("user_roles")
      .select("*", { count: "exact", head: true })
      .eq("role", role)
      .then(function (res) {
        if (!res.error) $(elId).textContent = res.count || 0;
      });
  }

  // Нақшро аввал бо функсияи сервер my_role мехонем, агар хато шавад, бо select
  function getRole(userId) {
    return db.rpc("my_role").then(function (r) {
      if (!r.error) {
        return { role: r.data || null, error: null };
      }
      return db.from("user_roles").select("role").eq("user_id", userId).maybeSingle().then(function (r2) {
        return { role: r2.data ? r2.data.role : null, error: r2.error || r.error };
      });
    }).catch(function (err) {
      return { role: null, error: err };
    });
  }

  function showProfile() {
    db.auth.getUser().then(function (res) {
      var user = res.data && res.data.user;
      if (!user) { showAuth(); return; }

      Promise.all([
        getRole(user.id),
        db.from("profiles").select("full_name, phone").eq("id", user.id).maybeSingle()
      ]).then(function (results) {
        var roleInfo = results[0];
        var profile = results[1].data;
        var role = roleInfo.role;

        // Проверка: этот аккаунт должен принадлежать именно этому приложению
        if (role !== ROLE) {
          db.auth.signOut().then(function () {
            showAuth();
            if (role && T["app_" + role]) {
              showMsg(
                $("authMsg"),
                t("err_role_mismatch", { role: t("role_" + role), app: t("app_" + role) }),
                "err"
              );
            } else {
              if (roleInfo.error) {
                showMsg($("authMsg"), t("err_profile") + " (" + (roleInfo.error.message || roleInfo.error) + ")", "err");
              } else {
                showMsg($("authMsg"), t("err_no_role"), "err");
              }
            }
          });
          return;
        }

        var hasName = !!(profile && profile.full_name);
        profileView = { role: role, hasName: hasName };

        $("userName").textContent = hasName ? profile.full_name : t("no_name");
        $("userEmail").textContent = user.email || "";
        $("userPhone").textContent = (profile && profile.phone) || "";
        $("roleBadge").textContent = t("role_" + role);
        $("roleNote").textContent = t("note_" + role);

        var isAdmin = role === "admin";
        $("adminBox").classList.toggle("hidden", !isAdmin);
        if (isAdmin) {
          countRole("customer", "cCustomers");
          countRole("seller", "cSellers");
          countRole("courier", "cCouriers");
          countRole("admin", "cAdmins");
        }

        $("authScreen").classList.add("hidden");
        $("profileScreen").classList.remove("hidden");
        document.dispatchEvent(new CustomEvent("ravon:ready", {
          detail: { db: db, user: user, role: role, profile: profile, lang: lang }
        }));
      }).catch(function () {
        showAuth();
        showMsg($("authMsg"), t("err_profile"), "err");
      });
    });
  }

  applyLang();

  // При открытии страницы: если пользователь уже вошёл, показываем профиль
  db.auth.getSession().then(function (res) {
    if (res.data && res.data.session) {
      showProfile();
    } else {
      showAuth();
    }
  });
})();
