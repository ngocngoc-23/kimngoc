// ============================================================
// forgot-password.js — Quên Mật Khẩu Nygo
// Luồng: Bước 1 nhập email → Gửi OTP qua EmailJS
//        Bước 2 nhập OTP + mật khẩu mới → Xác nhận
//        Bước 3 thành công
// ============================================================
 
document.addEventListener("DOMContentLoaded", function () {
 
  // Khởi tạo EmailJS
  if (typeof emailjs !== "undefined" && EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
  }
 
  var currentEmail = "";
  var generatedOTP = "";
  var otpExpireTime = 0;
  var countdownTimer = null;
 
  // ---- Helpers chuyển bước --------------------------------
  function goToStep(n) {
    document.querySelectorAll(".fp-step").forEach(function (el) {
      el.classList.remove("active");
    });
    var step = document.getElementById("step-" + n);
    if (step) step.classList.add("active");
  }
 
  // ---- Tạo OTP 6 chữ số ngẫu nhiên -----------------------
  function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
 
  // ---- Hiển thị lỗi ---------------------------------------
  function showError(stepNum, msg) {
    var el = document.getElementById("fp-error-" + stepNum);
    if (el) { el.textContent = msg; el.style.display = "block"; }
  }
  function clearError(stepNum) {
    var el = document.getElementById("fp-error-" + stepNum);
    if (el) { el.textContent = ""; el.style.display = "none"; }
  }
 
  // ---- Đếm ngược 120 giây ---------------------------------
  function startCountdown() {
    otpExpireTime = Date.now() + 120000; // 2 phút
    var countdownEl = document.getElementById("otp-countdown");
    var timerEl     = document.getElementById("otp-timer");
    var resendBtn   = document.getElementById("btn-resend");
 
    if (countdownTimer) clearInterval(countdownTimer);
 
    timerEl.style.display  = "inline";
    resendBtn.style.display = "none";
 
    countdownTimer = setInterval(function () {
      var remaining = Math.ceil((otpExpireTime - Date.now()) / 1000);
      if (remaining <= 0) {
        clearInterval(countdownTimer);
        countdownEl.textContent = "0";
        timerEl.style.display   = "none";
        resendBtn.style.display = "inline";
        generatedOTP = ""; // OTP hết hạn
      } else {
        countdownEl.textContent = remaining;
      }
    }, 1000);
  }
 
  // ---- Gửi OTP qua EmailJS --------------------------------
  function sendOTP(email, otp, isResend) {
    var btn     = document.getElementById("btn-send-otp");
    var btnText = btn.querySelector(".btn-text");
    var btnLoad = btn.querySelector(".btn-loading");
 
    if (btn) { btn.disabled = true; btnText.style.display = "none"; btnLoad.style.display = "inline"; }
 
    // Kiểm tra EmailJS đã cấu hình chưa
    if (typeof emailjs === "undefined" || EMAILJS_CONFIG.PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
      // Chế độ demo: không gửi mail thật, hiện OTP ra console
      console.warn("[NYGO Demo] OTP:", otp, "— Chưa cấu hình EmailJS");
      alert("[Demo Mode] Mã OTP của bạn là: " + otp + "\n(Cấu hình EmailJS để gửi email thật — xem file HUONG_DAN_EMAILJS.md)");
      if (btn) { btn.disabled = false; btnText.style.display = "inline"; btnLoad.style.display = "none"; }
      finishSendOTP(email, isResend);
      return;
    }
 
    // Gửi email thật qua EmailJS
    emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_OTP,
      {
        to_email: email,
        to_name:  email.split("@")[0],
        otp_code: otp,
        expire_min: "2"
      }
    ).then(function () {
      if (btn) { btn.disabled = false; btnText.style.display = "inline"; btnLoad.style.display = "none"; }
      finishSendOTP(email, isResend);
    }).catch(function (err) {
      if (btn) { btn.disabled = false; btnText.style.display = "inline"; btnLoad.style.display = "none"; }
      console.error("EmailJS error:", err);
      showError(1, "Gửi email thất bại. Kiểm tra lại cấu hình EmailJS.");
    });
  }
 
  function finishSendOTP(email, isResend) {
    if (!isResend) {
      document.getElementById("fp-email-display").textContent = email;
      goToStep(2);
    }
    startCountdown();
    // Focus ô OTP đầu tiên
    var firstBox = document.querySelector(".otp-box");
    if (firstBox) setTimeout(function () { firstBox.focus(); }, 100);
  }
 
  // ============================================================
  // BƯỚC 1 — Nhập email + gửi OTP
  // ============================================================
  var btnSend = document.getElementById("btn-send-otp");
  if (btnSend) {
    btnSend.addEventListener("click", function () {
      clearError(1);
      var email = document.getElementById("fp-email").value.trim().toLowerCase();
 
      if (!email || !email.includes("@") || !email.includes(".")) {
        showError(1, "Vui lòng nhập email hợp lệ.");
        document.getElementById("fp-email").classList.add("is-error");
        return;
      }
      document.getElementById("fp-email").classList.remove("is-error");
 
      currentEmail  = email;
      generatedOTP  = generateOTP();
      sendOTP(email, generatedOTP, false);
    });
  }
 
  // Enter trong ô email
  var fpEmailInput = document.getElementById("fp-email");
  if (fpEmailInput) {
    fpEmailInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") btnSend && btnSend.click();
    });
    fpEmailInput.addEventListener("input", function () {
      this.classList.remove("is-error"); clearError(1);
    });
  }
 
  // ============================================================
  // BƯỚC 2 — OTP boxes: tự động chuyển ô + xử lý backspace
  // ============================================================
  var otpBoxes = Array.from(document.querySelectorAll(".otp-box"));
 
  otpBoxes.forEach(function (box, idx) {
    box.addEventListener("input", function () {
      var val = box.value.replace(/\D/g, "");
      box.value = val ? val[val.length - 1] : "";
 
      if (box.value) {
        box.classList.add("filled");
        if (idx < otpBoxes.length - 1) otpBoxes[idx + 1].focus();
      } else {
        box.classList.remove("filled");
      }
    });
 
    box.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !box.value && idx > 0) {
        otpBoxes[idx - 1].focus();
        otpBoxes[idx - 1].value = "";
        otpBoxes[idx - 1].classList.remove("filled");
      }
    });
 
    // Cho phép paste toàn bộ 6 số vào ô đầu
    box.addEventListener("paste", function (e) {
      if (idx !== 0) return;
      e.preventDefault();
      var pasted = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "");
      otpBoxes.forEach(function (b, i) {
        b.value = pasted[i] || "";
        b.classList.toggle("filled", !!b.value);
      });
      var lastFilled = Math.min(pasted.length, otpBoxes.length) - 1;
      if (lastFilled >= 0) otpBoxes[lastFilled].focus();
    });
  });
 
  // Nút gửi lại
  var btnResend = document.getElementById("btn-resend");
  if (btnResend) {
    btnResend.addEventListener("click", function () {
      generatedOTP = generateOTP();
      otpBoxes.forEach(function (b) { b.value = ""; b.classList.remove("filled","is-error"); });
      clearError(2);
      sendOTP(currentEmail, generatedOTP, true);
    });
  }
 
  // Toggle hiện/ẩn mật khẩu
  function bindToggle(btnId, inputId) {
    var btn   = document.getElementById(btnId);
    var input = document.getElementById(inputId);
    if (btn && input) {
      btn.addEventListener("click", function () {
        input.type = input.type === "password" ? "text" : "password";
        btn.style.opacity = input.type === "text" ? "0.9" : "0.5";
      });
    }
  }
  bindToggle("toggle-fp-pw",      "fp-new-password");
  bindToggle("toggle-fp-confirm", "fp-confirm-password");
 
  // Nút đặt lại mật khẩu
  var btnReset = document.getElementById("btn-reset");
  if (btnReset) {
    btnReset.addEventListener("click", function () {
      clearError(2);
 
      // Đọc OTP người dùng nhập
      var enteredOTP = otpBoxes.map(function (b) { return b.value; }).join("");
      var newPw      = document.getElementById("fp-new-password").value;
      var confirmPw  = document.getElementById("fp-confirm-password").value;
 
      // Kiểm tra OTP đủ 6 số
      if (enteredOTP.length < 6) {
        showError(2, "Vui lòng nhập đủ 6 số của mã xác nhận.");
        otpBoxes.forEach(function (b) { b.classList.add("is-error"); });
        return;
      }
 
      // Kiểm tra OTP còn hạn
      if (!generatedOTP) {
        showError(2, "Mã xác nhận đã hết hạn. Vui lòng gửi lại.");
        otpBoxes.forEach(function (b) { b.classList.add("is-error"); });
        return;
      }
 
      // Kiểm tra OTP đúng
      if (enteredOTP !== generatedOTP) {
        showError(2, "Mã xác nhận không đúng. Vui lòng kiểm tra lại.");
        otpBoxes.forEach(function (b) { b.classList.add("is-error"); });
        setTimeout(function () {
          otpBoxes.forEach(function (b) { b.classList.remove("is-error"); });
        }, 600);
        return;
      }
 
      // Kiểm tra mật khẩu mới
      if (newPw.length < 6) {
        showError(2, "Mật khẩu mới phải có ít nhất 6 ký tự.");
        document.getElementById("fp-new-password").classList.add("is-error");
        return;
      }
      if (newPw !== confirmPw) {
        showError(2, "Mật khẩu xác nhận không khớp.");
        document.getElementById("fp-confirm-password").classList.add("is-error");
        return;
      }
 
      // Tất cả đúng → CẬP NHẬT mật khẩu mới vào localStorage
      var accounts = JSON.parse(localStorage.getItem("nygo_accounts") || "{}");
      var key = currentEmail.toLowerCase();
      if (accounts[key]) {
        accounts[key].password = newPw;
        localStorage.setItem("nygo_accounts", JSON.stringify(accounts));
        console.log("[Nygo] Đã cập nhật mật khẩu cho:", key);
      }
 
      // Dừng đếm ngược → chuyển bước 3 thành công
      if (countdownTimer) clearInterval(countdownTimer);
      goToStep(3);
    });
  }
 
});
// ============================================================
// JQUERY ENHANCEMENTS — OTP UX improvements
// ============================================================
$(document).ready(function () {

    // OTP box: auto-focus next + chỉ nhận số
    $(document).on('input', '.otp-box', function () {
        var val = $(this).val().replace(/[^0-9]/g, '');
        $(this).val(val);
        if (val.length === 1) {
            var next = $(this).next('.otp-box');
            if (next.length) next.focus();
        }
    });

    // OTP box: backspace → focus previous
    $(document).on('keydown', '.otp-box', function (e) {
        if (e.key === 'Backspace' && $(this).val() === '') {
            var prev = $(this).prev('.otp-box');
            if (prev.length) { prev.val('').focus(); }
        }
        // Paste: phân phối sang các ô
        if (e.key === 'Enter') {
            $('#btn-verify-otp').trigger('click');
        }
    });

    // Paste xử lý chia OTP
    $(document).on('paste', '.otp-box', function (e) {
        e.preventDefault();
        var pasted = (e.originalEvent.clipboardData || window.clipboardData)
            .getData('text').replace(/[^0-9]/g, '').slice(0, 6);
        var boxes = $('.otp-box');
        pasted.split('').forEach(function (ch, i) {
            boxes.eq(i).val(ch);
        });
        boxes.eq(Math.min(pasted.length, 5)).focus();
    });

    // Hiệu ứng border xanh khi OTP box được điền đủ
    $(document).on('input', '.otp-box', function () {
        var allFilled = $('.otp-box').toArray().every(function (b) { return $(b).val().length === 1; });
        $('.otp-box').toggleClass('otp-complete', allFilled);
    });

    // Xóa lỗi bước 1 khi gõ lại email
    $('#fp-email').on('input', function () {
        $('#fp-error-1').hide().text('');
    });

    // Xóa lỗi bước 2 khi gõ lại password
    $('#fp-new-password, #fp-confirm-password').on('input', function () {
        $('#fp-error-2').hide().text('');
        $(this).removeClass('is-invalid');
    });

});
