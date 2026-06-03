/**
 * header.js — Nygo Job Platform
 * Logic header dùng chung cho tất cả các trang.
 * Chạy sau khi header.html được load vào DOM.
 * Phụ thuộc: auth.js (NygoAuth)
 */

(function () {

  /* ============================================================
     KHỞI TẠO — Đợi header load xong rồi mới chạy
  ============================================================ */
  function initHeader() {
    var profileEl      = document.querySelector(".profile");
    var notificationEl = document.querySelector(".notification");
    var employerBtn    = document.querySelector(".rectangle-1");

    if (!profileEl) return false; // header chưa load xong

    _setupNotification(notificationEl);
    _setupEmployerBtn(employerBtn);
    _setupProfile(profileEl);
    _setActiveNavLink();
    return true;
  }

  /* ============================================================
     ICON CHUÔNG THÔNG BÁO
  ============================================================ */
  function _setupNotification(el) {
    if (!el) return;
    el.style.cursor = "pointer";

    el.addEventListener("click", function (e) {
      e.stopPropagation();
      if (NygoAuth.isLoggedIn()) {
        var savedJobs = [];
        try { savedJobs = JSON.parse(localStorage.getItem("nygo_saved_jobs") || "[]"); } catch(e) {}
        
        if (savedJobs.length > 0) {
            showHeaderToast("Bạn đã lưu " + savedJobs.length + " việc làm. Hãy kiểm tra trong menu cá nhân!");
        } else {
            showHeaderToast("Bạn chưa có thông báo mới.");
        }
      } else {
        showHeaderToast("Vui lòng đăng nhập để xem thông báo.", {
          action: { label: "Đăng nhập", fn: NygoAuth.redirectToLogin }
        });
      }
    });
  }

  /* ============================================================
     NÚT TRANG TUYỂN DỤNG
  ============================================================ */
  function _setupEmployerBtn(el) {
    if (!el) return;
    el.style.cursor = "pointer";
    el.addEventListener("click", function () {
      if (!NygoAuth.isLoggedIn()) {
        NygoAuth.redirectToLogin();
        return;
      }
      window.location.href = "congty.html";
    });
  }

  /* ============================================================
     ICON PROFILE — Thay đổi theo trạng thái đăng nhập
  ============================================================ */
  function _setupProfile(profileEl) {

    if (NygoAuth.isLoggedIn()) {
      /* ---------- ĐÃ ĐĂNG NHẬP: hiển thị chữ cái đầu tên ---------- */
      var user = NygoAuth.getUser();

      var initials = "U";
      if (user && user.name && user.name.length > 0)
        initials = user.name[0].toUpperCase();
      else if (user && user.email && user.email.length)
        initials = user.email[0].toUpperCase();

      // Reset background image, hiển thị avatar chữ
      profileEl.style.cssText = [
        "width:40px", "height:40px", "border-radius:50%",
        "background:#ffffff !important",
        "display:flex", "align-items:center", "justify-content:center",
        "color:#153173", "font-family:'Be Vietnam Pro',sans-serif",
        "font-weight:700", "font-size:18px", "cursor:pointer",
        "transition:.3s", "flex-shrink:0",
        "border:2.5px solid #7c3aed", "user-select:none",
        "box-shadow:0 0 0 3px rgba(124,58,237,.15)"
      ].join(";");

      profileEl.textContent = initials;
      profileEl.title = user && user.name
        ? user.name
        : (user && user.email ? user.email : "Tài khoản");

      profileEl.addEventListener("click", function (e) {
        e.stopPropagation();
        _showUserDropdown(profileEl, user);
      });

      // Đảm bảo nút Tuyển dụng hiển thị
      var frame = profileEl.parentElement;
      var employerBtn = frame && frame.querySelector(".rectangle-1");
      if (employerBtn) {
        employerBtn.style.display = "flex";
      }

    } else {
      /* ---------- CHƯA ĐĂNG NHẬP: hiển thị nút Đăng nhập / Đăng ký ---------- */
      var frame = profileEl.parentElement; // .frame

      // Ẩn icon profile mặc định
      profileEl.style.display = "none";
      
      // Ẩn nút "Trang tuyển dụng"
      var employerBtn = frame && frame.querySelector(".rectangle-1");
      if (employerBtn) {
        employerBtn.style.display = "none";
      }

      // Ẩn icon chuông khi chưa đăng nhập (tùy chọn — bỏ comment nếu muốn ẩn)
      // var bell = frame && frame.querySelector(".notification");
      // if (bell) bell.style.display = "none";

      // Tạo nhóm nút Đăng nhập + Đăng ký
      var authGroup = document.createElement("div");
      authGroup.id = "nygo-auth-group";
      authGroup.style.cssText = [
        "display:flex", "align-items:center", "gap:10px"
      ].join(";");

      // Nút Đăng nhập
      var loginBtn = document.createElement("a");
      loginBtn.href = "login.html";
      loginBtn.textContent = "Đăng nhập";
      loginBtn.style.cssText = [
        "display:flex", "align-items:center", "justify-content:center",
        "width:115px", "height:40px", "box-sizing:border-box",
        "color:#153173", "font-family:'Be Vietnam Pro',sans-serif",
        "font-size:15px", "font-weight:600",
        "text-decoration:none", "cursor:pointer",
        "border-radius:999px", "background:#fff",
        "border:2px solid #153173",
        "transition:all .3s ease"
      ].join(";");
      loginBtn.addEventListener("mouseover", function () {
        loginBtn.style.background = "linear-gradient(135deg, #2563ff, #7c3aed)";
        loginBtn.style.color = "#fff";
        loginBtn.style.border = "2px solid transparent";
      });
      loginBtn.addEventListener("mouseout", function () {
        loginBtn.style.background = "#fff";
        loginBtn.style.color = "#153173";
        loginBtn.style.border = "2px solid #153173";
      });

      // Nút Đăng ký
      var registerBtn = document.createElement("a");
      registerBtn.href = "register.html";
      registerBtn.textContent = "Đăng ký";
      registerBtn.style.cssText = [
        "display:flex", "align-items:center", "justify-content:center",
        "width:115px", "height:40px", "box-sizing:border-box",
        "color:#153173", "font-family:'Be Vietnam Pro',sans-serif",
        "font-size:15px", "font-weight:600",
        "text-decoration:none", "cursor:pointer",
        "border-radius:999px", "background:#fff",
        "border:2px solid #153173",
        "transition:all .3s ease"
      ].join(";");
      registerBtn.addEventListener("mouseover", function () {
        registerBtn.style.background = "linear-gradient(135deg, #2563ff, #7c3aed)";
        registerBtn.style.color = "#fff";
        registerBtn.style.border = "2px solid transparent";
      });
      registerBtn.addEventListener("mouseout", function () {
        registerBtn.style.background = "#fff";
        registerBtn.style.color = "#153173";
        registerBtn.style.border = "2px solid #153173";
      });

      authGroup.appendChild(loginBtn);
      authGroup.appendChild(registerBtn);

      // Chèn vào frame
      if (employerBtn) {
        frame.insertBefore(authGroup, employerBtn);
      } else if (frame) {
        frame.appendChild(authGroup);
      }
    }
  }

  /* ============================================================
     DROPDOWN KHI ĐÃ ĐĂNG NHẬP
  ============================================================ */
  function _showUserDropdown(anchor, user) {
    var existing = document.getElementById("nygo-user-menu");
    if (existing) { existing.remove(); return; }

    var savedJobs = [];
    try { savedJobs = JSON.parse(localStorage.getItem("nygo_saved_jobs") || "[]"); } catch(e) {}

    var savedItems = "";
    if (savedJobs.length === 0) {
        savedItems = '<p class="text-muted small px-3 mb-0">Chưa có việc làm nào được lưu.</p>';
    } else {
        savedItems = savedJobs.slice(0, 3).map(function(job) {
            return '<a href="' + (job.url || "chitiettuyendung.html") + '" class="dropdown-item small text-truncate" style="max-width:220px" title="' + job.title + '">'
                 + '• ' + job.title + (job.company ? ' <span class="text-muted">— ' + job.company + '</span>' : '')
                 + '</a>';
        }).join("");
        if (savedJobs.length > 3) {
            savedItems += '<p class="px-3 mb-0 small" style="color:#7c3aed">+' + (savedJobs.length - 3) + ' việc làm khác</p>';
        }
    }

    var rect = anchor.getBoundingClientRect();

    var menu = document.createElement("div");
    menu.id = "nygo-user-menu";
    menu.className = "dropdown-menu show shadow border-0 rounded-3 py-2";
    menu.style.cssText = "position:absolute;min-width:230px;z-index:9999;top:" + (rect.bottom + window.scrollY + 8) + "px;left:" + Math.max(8, rect.left + window.scrollX - 140) + "px;animation:nygo-fadein .15s ease";
    menu.innerHTML = `
        <div class="px-3 pt-1 pb-1">
            ${user && user.name ? '<p class="fw-bold mb-0" style="color:#153173">' + user.name + '</p>' : ''}
            <p class="text-muted small mb-0">${user && user.email ? user.email : ""}</p>
        </div>
        <hr class="my-2">
        <div class="d-flex justify-content-between align-items-center px-3 mb-1">
            <span class="fw-bold small" style="color:#153173">❤️ Việc làm đã lưu</span>
            <a href="vieclamdaluu.html" class="small text-decoration-none" style="color:#7c3aed">Xem tất cả</a>
        </div>
        ${savedItems}
        <hr class="my-2">
        <button id="nygo-logout-btn" class="dropdown-item fw-semibold" style="color:#e53e3e">🚪 Đăng xuất</button>
    `;

    _ensureFadeinStyle();
    document.body.appendChild(menu);

    document.getElementById("nygo-logout-btn").addEventListener("click", function() {
        NygoAuth.logout();
    });

    setTimeout(function() {
        function _close() {
            menu.remove();
            document.removeEventListener("click", _close);
            window.removeEventListener("scroll", _close);
        }
        document.addEventListener("click", _close);
        window.addEventListener("scroll", _close, { passive: true });
    }, 10);
}

  /* ============================================================
     ACTIVE NAV LINK THEO TRANG HIỆN TẠI
  ============================================================ */
  function _setActiveNavLink() {
    var page = window.location.pathname.split("/").pop() || "index.html";
    var map = {
      "index.html":       ".home-link",
      "":                 ".home-link",
      "vieclam.html":     ".job-link",
      "congty.html":      ".company-link",
      "vechungtoi.html":  ".about-link"
    };
    var selector = map[page];
    if (selector) {
      var el = document.querySelector(selector);
      if (el) el.classList.add("active");
    }
  }

  /* ============================================================
     TOAST THÔNG BÁO (dùng chung)
  ============================================================ */
  function showHeaderToast(msg, options) {
    var old = document.getElementById("nygo-toast");
    if (old) old.remove();

    _ensureFadeinStyle();

    var toast = document.createElement("div");
    toast.id = "nygo-toast";
    
    // Tìm vị trí icon chuông để căn giữa
    var bell = document.querySelector(".notification");
    var topPos = 110 + window.scrollY;
    var leftPos = "auto";
    var rightPos = "24px";
    var transformStyle = "none";
    var animName = "nygo-fadein";

    if (bell) {
        var rect = bell.getBoundingClientRect();
        topPos = rect.bottom + window.scrollY + 16;
        leftPos = (rect.left + window.scrollX + rect.width / 2) + "px";
        rightPos = "auto";
        transformStyle = "translateX(-50%)";
        animName = "nygo-fadein-center";
        
        // Thêm CSS riêng cho animation căn giữa nếu chưa có
        if (!document.getElementById("nygo-toast-center-style")) {
            var style = document.createElement("style");
            style.id = "nygo-toast-center-style";
            style.textContent = "@keyframes nygo-fadein-center{from{opacity:0;transform:translate(-50%, -8px)}to{opacity:1;transform:translate(-50%, 0)}}";
            document.head.appendChild(style);
        }
    }

    toast.style.cssText = [
      "position:absolute", "top:" + topPos + "px", 
      (leftPos !== "auto" ? "left:" + leftPos : "right:" + rightPos),
      "background:#fff",
      "border-radius:12px", "box-shadow:0 8px 32px rgba(0,0,0,.15)",
      "padding:14px 18px", "display:flex", "align-items:center",
      "gap:12px", "z-index:9999",
      "font-family:'Be Vietnam Pro',sans-serif", "font-size:14px",
      "color:#333", "max-width:320px", 
      "transform:" + transformStyle,
      "animation:" + animName + " .2s ease"
    ].join(";");

    var icon = document.createElement("span");
    icon.textContent = "🔔";
    icon.style.fontSize = "18px";
    toast.appendChild(icon);

    var text = document.createElement("span");
    text.textContent = msg;
    text.style.flex = "1";
    toast.appendChild(text);

    if (options && options.action) {
      var btn = document.createElement("button");
      btn.textContent = options.action.label;
      btn.style.cssText = [
        "background:linear-gradient(135deg,#7c3aed,#a855f7)", "color:#fff",
        "border:none", "border-radius:8px", "padding:5px 12px",
        "font-size:13px", "font-weight:600",
        "font-family:'Be Vietnam Pro',sans-serif",
        "cursor:pointer", "white-space:nowrap"
      ].join(";");
      btn.addEventListener("click", function () {
        toast.remove();
        options.action.fn();
      });
      toast.appendChild(btn);
    }

    var closeBtn = document.createElement("button");
    closeBtn.textContent = "×";
    closeBtn.style.cssText = "background:none;border:none;font-size:18px;color:#aaa;cursor:pointer;padding:0 0 0 4px;line-height:1;";
    closeBtn.addEventListener("click", function () { toast.remove(); });
    toast.appendChild(closeBtn);

    document.body.appendChild(toast);
    
    // Tự đóng sau 4 giây
    var timer = setTimeout(function () { 
        if (toast.parentNode) toast.remove(); 
        window.removeEventListener("scroll", _closeToast);
    }, 4000);

    // Đóng khi cuộn trang
    function _closeToast() {
        if (toast.parentNode) toast.remove();
        clearTimeout(timer);
        window.removeEventListener("scroll", _closeToast);
    }
    // Delay 10ms để tránh trigger scroll ngay lập tức nếu đang scroll
    setTimeout(function() {
        window.addEventListener("scroll", _closeToast, { passive: true });
    }, 10);
  }

  /* ============================================================
     HELPER: Đảm bảo keyframe animation tồn tại
  ============================================================ */
  function _ensureFadeinStyle() {
    if (!document.getElementById("nygo-toast-style")) {
      var style = document.createElement("style");
      style.id = "nygo-toast-style";
      style.textContent = "@keyframes nygo-fadein{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}";
      document.head.appendChild(style);
    }
  }

  /* ============================================================
     POLLING — Đợi header.html load xong vào DOM
  ============================================================ */
  document.addEventListener("DOMContentLoaded", function () {
    var tries = 0;
    var poll = setInterval(function () {
      tries++;
      if (initHeader()) {
        clearInterval(poll);
      }
      if (tries > 50) clearInterval(poll); // timeout 5s
    }, 100);
  });

  // Expose toast toàn cục để các module khác dùng nếu cần
  window.showHeaderToast = showHeaderToast;

})();
