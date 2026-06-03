// ============================================================
// login.js — Đăng Nhập Nygo
// Kiểm tra email + mật khẩu, sử dụng jQuery cho validation UI
// ============================================================

$(document).ready(function () {

  // Đã đăng nhập rồi → về trang chủ
  if (NygoAuth.isLoggedIn()) {
    window.location.href = NygoAuth.getReturnUrl();
    return;
  }

  // ----------------------------------------------------------
  // CHECKBOX "Lưu đăng nhập"
  // ----------------------------------------------------------
  $("#custom-checkbox").on("click", toggleRemember);
  $("#custom-checkbox").on("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleRemember(); }
  });
  $("#label-remember").on("click", function (e) {
    e.preventDefault();
    toggleRemember();
  });

  function toggleRemember() {
    var cb = document.getElementById("checkbox-remember");
    var custom = document.getElementById("custom-checkbox");
    if (!cb || !custom) return;
    cb.checked = !cb.checked;
    $(custom).toggleClass("checked", cb.checked);
    custom.setAttribute("aria-checked", cb.checked);
  }

  // ----------------------------------------------------------
  // HIỆN / ẨN MẬT KHẨU
  // ----------------------------------------------------------
  $("#toggle-password").on("click", function () {
    var pw = $("#input-password");
    pw.attr("type", pw.attr("type") === "password" ? "text" : "password");
  });

  // ----------------------------------------------------------
  // XÓA LỖI KHI GÕ LẠI
  // ----------------------------------------------------------
  $("#input-email, #input-password").on("input", function () {
    $(this).removeClass("is-error");
    clearError();
  });

  // ----------------------------------------------------------
  // XỬ LÝ ĐĂNG NHẬP
  // ----------------------------------------------------------
  $("#btn-login").on("click", handleLogin);
  $("#input-password").on("keydown", function (e) {
    if (e.key === "Enter") handleLogin();
  });

  function handleLogin() {
    var email    = $("#input-email").val().trim().toLowerCase();
    var password = $("#input-password").val();

    clearError();

    // Validation bằng jQuery
    if (!email) {
      $("#input-email").addClass("is-error");
      showError("Vui lòng nhập email.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      $("#input-email").addClass("is-error");
      showError("Email không hợp lệ.");
      return;
    }
    if (!password) {
      $("#input-password").addClass("is-error");
      showError("Vui lòng nhập mật khẩu.");
      return;
    }

    var result = NygoAuth.login(email, password);

    if (!result.success) {
      if (result.message.includes("Mật khẩu")) {
        $("#input-password").addClass("is-error");
      } else {
        $("#input-email").addClass("is-error");
      }
      showError(result.message);
      return;
    }

    window.location.href = NygoAuth.getReturnUrl();
  }

  // ----------------------------------------------------------
  // HIỂN THỊ / XÓA LỖI
  // ----------------------------------------------------------
  function showError(msg) {
    var errEl = document.getElementById("login-error");
    if (!errEl) {
      errEl = $("<p>").attr("id", "login-error").css({
        margin: "8px 0 0 142px",
        color: "#e53e3e",
        fontSize: "14px",
        fontFamily: "'Be Vietnam Pro', sans-serif",
        fontWeight: "500"
      })[0];
      $("#btn-login").before(errEl);
    }
    $("#login-error").text("⚠ " + msg);
  }

  function clearError() {
    $("#login-error").text("");
  }

});
