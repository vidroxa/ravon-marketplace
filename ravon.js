(function () {
  "use strict";

  var APP = window.RAVON_APP || {};

  // Настройки проекта (эти ключи публичные, их можно хранить в браузере)
  var SUPABASE_URL = "https://uxscrdewaluxfuaniqrc.supabase.co";
  var SUPABASE_KEY = "sb_publishable_tbL55uFCfsa4XTxiH6dvOQ_zkhEPlMJ";

  var db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  var ROLE_NAMES = {
    customer: "Покупатель",
    seller: "Продавец",
    courier: "Курьер",
    admin: "Администратор"
  };

  var APPS = {
    customer: { name: "RAVON Покупатель", page: "customer.html" },
    seller: { name: "RAVON Продавец", page: "seller.html" },
    courier: { name: "RAVON Курьер", page: "courier.html" },
    admin: { name: "RAVON Admin", page: "admin.html" }
  };

  document.title = APP.title || "RAVON";

  var root = document.getElementById("app");

  var tabsHtml = APP.signup
    ? '<div class="tabs">' +
      '<button class="tab active" id="tabLogin" type="button">Вход</button>' +
      '<button class="tab" id="tabSignup" type="button">Регистрация</button>' +
      "</div>"
    : "";

  var signupHtml = APP.signup
    ? '<form id="signupForm" class="hidden" autocomplete="on">' +
      '<div class="muted">Регистрация: ' + (ROLE_NAMES[APP.role] || "") + "</div>" +
      '<label for="suName">Имя и фамилия</label>' +
      '<input id="suName" type="text" autocomplete="name" required>' +
      '<label for="suPhone">Номер телефона</label>' +
      '<input id="suPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+992 ..." required>' +
      '<label for="suEmail">Электронная почта</label>' +
      '<input id="suEmail" type="email" inputmode="email" autocomplete="email" required>' +
      '<label for="suPassword">Пароль (минимум 6 символов)</label>' +
      '<input id="suPassword" type="password" autocomplete="new-password" minlength="6" required>' +
      '<button class="btn" id="signupBtn" type="submit">Зарегистрироваться</button>' +
      "</form>"
    : "";

  root.innerHTML =
    "<header>" +
    '<div class="logo">RAV<span>O</span>N</div>' +
    '<div class="tagline" id="appTitle"></div>' +
    "</header>" +
    "<main>" +
    '<div id="authScreen" class="card">' +
    tabsHtml +
    '<form id="loginForm" autocomplete="on">' +
    '<label for="loginEmail">Электронная почта</label>' +
    '<input id="loginEmail" type="email" inputmode="email" autocomplete="email" required>' +
    '<label for="loginPassword">Пароль</label>' +
    '<input id="loginPassword" type="password" autocomplete="current-password" required>' +
    '<button class="btn" id="loginBtn" type="submit">Войти</button>' +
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
    '<div class="stat"><b id="cCustomers">0</b><span>Покупатели</span></div>' +
    '<div class="stat"><b id="cSellers">0</b><span>Продавцы</span></div>' +
    '<div class="stat"><b id="cCouriers">0</b><span>Курьеры</span></div>' +
    '<div class="stat"><b id="cAdmins">0</b><span>Администраторы</span></div>' +
    "</div></div>" +
    '<div class="note" id="roleNote"></div>' +
    '<button class="btn secondary" id="logoutBtn" type="button">Выйти из аккаунта</button>' +
    '<div id="profileMsg" class="msg"></div>' +
    "</div>" +
    '<div class="small-link"><a href="index.html">Все приложения RAVON</a></div>' +
    "</main>";

  function $(id) { return document.getElementById(id); }

  $("appTitle").textContent = APP.title || "";

  function showMsg(el, text, type) {
    el.textContent = text;
    el.className = "msg " + type;
  }

  function clearMsg(el) {
    el.textContent = "";
    el.className = "msg";
  }

  function translateError(err) {
    var m = (err && err.message ? err.message : "").toLowerCase();
    if (m.indexOf("invalid login credentials") !== -1) return "Неверный email или пароль.";
    if (m.indexOf("user already registered") !== -1) return "Этот email уже зарегистрирован. Попробуйте войти. Один email можно использовать только для одной роли.";
    if (m.indexOf("password should be at least") !== -1) return "Пароль должен содержать минимум 6 символов.";
    if (m.indexOf("email not confirmed") !== -1) return "Подтвердите email по ссылке из письма и войдите снова.";
    if (m.indexOf("rate limit") !== -1 || m.indexOf("too many") !== -1) return "Слишком много попыток. Подождите немного и повторите.";
    if (m.indexOf("unable to validate email") !== -1 || m.indexOf("invalid email") !== -1) return "Проверьте правильность email.";
    if (m.indexOf("failed to fetch") !== -1 || m.indexOf("network") !== -1) return "Нет соединения с интернетом. Повторите позже.";
    return "Произошла ошибка. Попробуйте ещё раз.";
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
    btn.textContent = "Входим...";
    clearMsg($("authMsg"));

    db.auth.signInWithPassword({
      email: $("loginEmail").value.trim(),
      password: $("loginPassword").value
    }).then(function (res) {
      btn.disabled = false;
      btn.textContent = "Войти";
      if (res.error) {
        showMsg($("authMsg"), translateError(res.error), "err");
        return;
      }
      showProfile();
    }).catch(function (err) {
      btn.disabled = false;
      btn.textContent = "Войти";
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
        showMsg($("authMsg"), "Укажите имя и фамилию.", "err");
        return;
      }
      if (phone.replace(/[^0-9]/g, "").length < 9) {
        showMsg($("authMsg"), "Укажите правильный номер телефона.", "err");
        return;
      }
      if (password.length < 6) {
        showMsg($("authMsg"), "Пароль должен содержать минимум 6 символов.", "err");
        return;
      }

      btn.disabled = true;
      btn.textContent = "Регистрируем...";
      clearMsg($("authMsg"));

      db.auth.signUp({
        email: $("suEmail").value.trim(),
        password: password,
        options: {
          data: {
            full_name: name,
            phone: phone,
            role: APP.role
          }
        }
      }).then(function (res) {
        btn.disabled = false;
        btn.textContent = "Зарегистрироваться";
        if (res.error) {
          showMsg($("authMsg"), translateError(res.error), "err");
          return;
        }
        if (!res.data.session) {
          setTab("login");
          showMsg($("authMsg"), "Аккаунт создан. Мы отправили письмо: подтвердите email и войдите.", "ok");
          return;
        }
        showProfile();
      }).catch(function (err) {
        btn.disabled = false;
        btn.textContent = "Зарегистрироваться";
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

  function showProfile() {
    db.auth.getUser().then(function (res) {
      var user = res.data && res.data.user;
      if (!user) { showAuth(); return; }

      Promise.all([
        db.from("user_roles").select("role").eq("user_id", user.id).maybeSingle(),
        db.from("profiles").select("full_name, phone").eq("id", user.id).maybeSingle()
      ]).then(function (results) {
        var roleRow = results[0].data;
        var profile = results[1].data;
        var role = roleRow ? roleRow.role : null;

        // Проверка: этот аккаунт должен принадлежать именно этому приложению
        if (role !== APP.role) {
          db.auth.signOut().then(function () {
            showAuth();
            if (role && APPS[role]) {
              showMsg(
                $("authMsg"),
                "Этот аккаунт зарегистрирован как «" + ROLE_NAMES[role] +
                "». Откройте приложение «" + APPS[role].name + "» (" + APPS[role].page + ").",
                "err"
              );
            } else {
              showMsg($("authMsg"), "Для этого аккаунта роль не назначена. Обратитесь в поддержку.", "err");
            }
          });
          return;
        }

        $("roleBadge").textContent = ROLE_NAMES[role] || role;
        $("userName").textContent = (profile && profile.full_name) || "Без имени";
        $("userEmail").textContent = user.email || "";
        $("userPhone").textContent = (profile && profile.phone) || "";
        $("roleNote").textContent = APP.note || "";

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
      }).catch(function () {
        showAuth();
        showMsg($("authMsg"), "Не удалось загрузить профиль. Попробуйте позже.", "err");
      });
    });
  }

  // При открытии страницы: если пользователь уже вошёл, показываем профиль
  db.auth.getSession().then(function (res) {
    if (res.data && res.data.session) {
      showProfile();
    } else {
      showAuth();
    }
  });
})();
