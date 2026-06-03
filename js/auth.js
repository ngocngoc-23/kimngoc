// ============================================================
// auth.js — Hệ thống xác thực Nygo
// Dùng localStorage để lưu tài khoản đã đăng ký,
// sessionStorage để lưu phiên đăng nhập hiện tại.
// ============================================================
 
var NygoAuth = (function () {
 
  var SESSION_KEY  = "nygo_session";   // phiên đăng nhập hiện tại
  var ACCOUNTS_KEY = "nygo_accounts";  // danh sách tài khoản đã đăng ký
 
  // ----------------------------------------------------------
  // QUẢN LÝ DANH SÁCH TÀI KHOẢN (localStorage - tồn tại lâu dài)
  // ----------------------------------------------------------
 
  function getAccounts() {
    try {
      var raw = localStorage.getItem(ACCOUNTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
 
  function saveAccounts(accounts) {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  }
 
  // Đăng ký tài khoản mới
  function register(email, password, name) {
    var accounts = getAccounts();
    var key = email.toLowerCase();
    if (accounts[key]) {
      return { success: false, message: "Email này đã được đăng ký. Vui lòng đăng nhập." };
    }
    accounts[key] = { email: key, name: name, password: password };
    saveAccounts(accounts);
    return { success: true };
  }
 
  // Xác thực đăng nhập — kiểm tra email + mật khẩu khớp
  function login(email, password) {
    var accounts = getAccounts();
    var key = email.toLowerCase();
    var account = accounts[key];
 
    if (!account) {
      return { success: false, message: "Email chưa được đăng ký. Vui lòng tạo tài khoản." };
    }
    if (account.password !== password) {
      return { success: false, message: "Mật khẩu không đúng. Vui lòng thử lại." };
    }
    // Đăng nhập thành công → lưu phiên
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({
      email: account.email,
      name: account.name
    }));
    return { success: true };
  }
 
  // ----------------------------------------------------------
  // QUẢN LÝ PHIÊN ĐĂNG NHẬP (sessionStorage - mất khi đóng tab)
  // ----------------------------------------------------------
 
  function getUser() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
 
  // Dùng khi đăng ký xong → tự động đăng nhập
  function setUser(userData) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(userData));
  }
 
  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = "login.html";  // luôn về trang đăng nhập
  }
 
  function isLoggedIn() {
    return getUser() !== null;
  }
 
  // ----------------------------------------------------------
  // ĐIỀU HƯỚNG
  // ----------------------------------------------------------
 
  function redirectToLogin() {
    var returnUrl = encodeURIComponent(window.location.href);
    window.location.href = "login.html?returnUrl=" + returnUrl;
  }
 
  function getReturnUrl() {
    var params = new URLSearchParams(window.location.search);
    var returnUrl = params.get("returnUrl");
    return returnUrl ? decodeURIComponent(returnUrl) : "index.html";
  }
 
  // ----------------------------------------------------------
  // PUBLIC API
  // ----------------------------------------------------------
  return {
    register: register,
    login: login,
    getUser: getUser,
    setUser: setUser,
    logout: logout,
    isLoggedIn: isLoggedIn,
    redirectToLogin: redirectToLogin,
    getReturnUrl: getReturnUrl
  };
 
})();
 