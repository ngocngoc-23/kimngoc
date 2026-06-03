// ============================================================
// register.js — Đăng Ký Nygo
// Lưu tài khoản vào localStorage qua NygoAuth.register()
// Sử dụng jQuery cho validation UI
// ============================================================

$(document).ready(function () {

  if (NygoAuth.isLoggedIn()) {
    window.location.href = "index.html";
    return;
  }

  // ----------------------------------------------------------
  // HIỆN / ẨN MẬT KHẨU
  // ----------------------------------------------------------
  function bindToggle(btnId, inputId) {
    $("#" + btnId).on("click", function () {
      var input = $("#" + inputId);
      var isText = input.attr("type") === "text";
      input.attr("type", isText ? "password" : "text");
      $(this).css("opacity", isText ? "0.5" : "0.9");
    });
  }
  bindToggle("toggle-reg-password", "reg-password");
  bindToggle("toggle-reg-confirm",  "reg-confirm");

  // ----------------------------------------------------------
  // CHECKBOX ĐIỀU KHOẢN
  // ----------------------------------------------------------
  $("#reg-checkbox").on("click", toggleTerms);
  $("#reg-checkbox").on("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleTerms(); }
  });
  $("#reg-terms-label").on("click", function (e) {
    if ($(e.target).hasClass("reg-terms-link")) return;
    e.preventDefault();
    toggleTerms();
  });

  function toggleTerms() {
    var cb = document.getElementById("reg-checkbox-hidden");
    if (!cb) return;
    cb.checked = !cb.checked;
    $("#reg-checkbox").toggleClass("checked", cb.checked);
    document.getElementById("reg-checkbox").setAttribute("aria-checked", cb.checked);
    if (cb.checked) $("#reg-checkbox").css("borderColor", "");
  }

  // ----------------------------------------------------------
  // HIỂN THỊ / XÓA LỖI
  // ----------------------------------------------------------
  function showError(msg) {
    $("#reg-error").text("⚠ " + msg).show();
  }
  function clearError() {
    $("#reg-error").text("").hide();
  }
  function setInputError(id, hasError) {
    $("#" + id).toggleClass("is-error", hasError);
  }

  // ----------------------------------------------------------
  // XÓA LỖI KHI GÕ LẠI (jQuery)
  // ----------------------------------------------------------
  $("#reg-name, #reg-email, #reg-password, #reg-confirm").on("input", function () {
    $(this).removeClass("is-error");
    clearError();
  });

  // Hint realtime độ dài mật khẩu
  $("#reg-password").on("input", function () {
    var len = $(this).val().length;
    var hint = $("#reg-pw-hint");
    if (!hint.length) return;
    if (len === 0) {
      hint.text("").attr("class", "reg-pw-hint");
    } else if (len < 6) {
      hint.text("Cần thêm " + (6 - len) + " ký tự nữa").attr("class", "reg-pw-hint hint-weak");
    } else {
      hint.text("Mật khẩu hợp lệ ✓").attr("class", "reg-pw-hint hint-ok");
    }
  });

  // ----------------------------------------------------------
  // VALIDATION
  // ----------------------------------------------------------
  function validate(name, email, password, confirm) {
    ["reg-name","reg-email","reg-password","reg-confirm"].forEach(function(id) {
      setInputError(id, false);
    });
    clearError();

    if (!name) {
      setInputError("reg-name", true);
      showError("Vui lòng nhập họ và tên.");
      return false;
    }
    if (!email || !email.includes("@") || !email.includes(".")) {
      setInputError("reg-email", true);
      showError("Vui lòng nhập email hợp lệ (vd: ten@gmail.com).");
      return false;
    }
    if (password.length < 6) {
      setInputError("reg-password", true);
      showError("Mật khẩu phải có ít nhất 6 ký tự.");
      return false;
    }
    if (password !== confirm) {
      setInputError("reg-confirm", true);
      showError("Mật khẩu xác nhận không khớp.");
      return false;
    }
    var cb = document.getElementById("reg-checkbox-hidden");
    if (!cb || !cb.checked) {
      $("#reg-checkbox").css("borderColor", "#e53e3e");
      showError("Vui lòng đồng ý với Điều khoản dịch vụ.");
      return false;
    }
    return true;
  }

  // ----------------------------------------------------------
  // XỬ LÝ ĐĂNG KÝ
  // ----------------------------------------------------------
  function handleRegister() {
    var name     = $("#reg-name").val().trim();
    var email    = $("#reg-email").val().trim().toLowerCase();
    var password = $("#reg-password").val();
    var confirm  = $("#reg-confirm").val();

    if (!validate(name, email, password, confirm)) return;

    var result = NygoAuth.register(email, password, name);

    if (!result.success) {
      setInputError("reg-email", true);
      showError(result.message);
      return;
    }

    NygoAuth.setUser({ email: email, name: name });
    window.location.href = "index.html";
  }

  $("#btn-register").on("click", handleRegister);
  $("#reg-confirm").on("keydown", function (e) {
    if (e.key === "Enter") handleRegister();
  });

});
