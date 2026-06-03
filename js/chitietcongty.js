document.addEventListener("DOMContentLoaded", function () {

    // ---- Điều hướng từ card danh sách ----
    const hoaSenCard = document.getElementById("hoaSenCard");
    if (hoaSenCard) {
        hoaSenCard.addEventListener("click", function () {
            window.location.href = "chitietcongty.html";
        });
    }

    // ---- Nút Theo dõi ----
    const btnFollow  = document.getElementById("btnFollow");
    const followIcon = document.getElementById("followIcon");
    const followText = document.getElementById("followText");

    if (!btnFollow) return;

    // Lấy trạng thái đã lưu (nếu có)
    const COMPANY_ID   = "hoa-sen-group";
    const STORAGE_KEY  = "followed_companies";

    function getFollowed() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveFollowed(list) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    function isFollowing() {
        return getFollowed().includes(COMPANY_ID);
    }

    // Áp dụng trạng thái lên button
    function applyState(following, animate) {
        if (following) {
            btnFollow.classList.add("following");
            followIcon.className = "fa-solid fa-check me-2";
            followText.textContent = "Đang theo dõi";
        } else {
            btnFollow.classList.remove("following");
            followIcon.className = "fa-solid fa-plus me-2";
            followText.textContent = "Theo dõi";
        }

        if (animate) showToast(following);
    }

    // Khởi tạo trạng thái ban đầu (không animation)
    applyState(isFollowing(), false);

    // Xử lý click
    btnFollow.addEventListener("click", function () {
        const list = getFollowed();
        const currently = isFollowing();

        if (currently) {
            // Bỏ theo dõi
            const updated = list.filter(id => id !== COMPANY_ID);
            saveFollowed(updated);
        } else {
            // Theo dõi
            list.push(COMPANY_ID);
            saveFollowed(list);
        }

        applyState(!currently, true);
    });

    // ---- Toast notification ----
    let toastTimer = null;

    function showToast(following) {
        // Xoá toast cũ nếu đang hiện
        const existing = document.querySelector(".follow-toast");
        if (existing) existing.remove();
        clearTimeout(toastTimer);

        const toast = document.createElement("div");
        toast.className = "follow-toast " + (following ? "toast-follow" : "toast-unfollow");
        toast.innerHTML = following
            ? '<i class="fa-solid fa-bell"></i> Đã theo dõi <strong>Tập đoàn Hoa Sen</strong>'
            : '<i class="fa-solid fa-bell-slash"></i> Đã bỏ theo dõi <strong>Tập đoàn Hoa Sen</strong>';

        document.body.appendChild(toast);

        // Trigger animation
        requestAnimationFrame(() => {
            requestAnimationFrame(() => toast.classList.add("show"));
        });

        // Tự ẩn sau 3 giây
        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 350);
        }, 3000);
    }

});