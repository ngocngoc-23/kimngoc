document.addEventListener('DOMContentLoaded', function () {

    if (!NygoAuth.isLoggedIn()) {
        NygoAuth.redirectToLogin();
        return;
    }

    const renderTarget = document.getElementById('saved-jobs-render-target');
    
    function renderSavedJobs() {
        let savedJobs = [];
        try { savedJobs = JSON.parse(localStorage.getItem("nygo_saved_jobs") || "[]"); } catch(e) {}

        if (savedJobs.length === 0) {
            renderTarget.innerHTML = `
                <div class="empty-state">
                    <img src="https://cdn-icons-png.flaticon.com/512/7486/7486754.png" alt="Empty" style="width:120px; opacity:0.6; margin-bottom: 20px;">
                    <h5>Bạn chưa lưu việc làm nào!</h5>
                    <p class="text-muted mb-4">Hãy khám phá các cơ hội nghề nghiệp và lưu lại những công việc ưng ý nhé.</p>
                    <a href="vieclam.html" class="btn-primary-gradient" style="display:inline-flex; text-decoration:none; padding:10px 24px; border-radius:999px;">
                        <span style="color:#fff; font-weight:600;">Khám phá ngay</span>
                    </a>
                </div>
            `;
            return;
        }

        let html = '';
        savedJobs.forEach((job, index) => {
            // Dùng logo FPT mặc định cho đẹp, thực tế sẽ lấy từ job.logo
            const logoBg = job.logo ? job.logo : "url('img/fpt-logo.png') center/contain no-repeat";
            
            html += `
            <div class="job-item-card" style="margin-bottom: 16px; background: #fff;">
                <div class="card-inner-top">
                    <div class="comp-logo" style="background: ${logoBg}; border-radius: 12px; background-color: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.05)"></div>
                    <div class="comp-details">
                        <h3 class="job-name">${job.title}</h3>
                        <p class="company-text">${job.company || 'Công ty ẩn danh'}</p>
                    </div>
                    <div class="card-right-aside" style="flex-direction: row; align-items: center; justify-content: flex-end; gap: 12px;">
                        <button class="btn-remove-saved" data-index="${index}"><i class="fa-regular fa-trash-can me-1"></i> Bỏ lưu</button>
                        <a href="${job.url || 'chitiettuyendung.html'}" class="btn-apply-job-action" style="text-decoration:none; text-align:center;">Xem chi tiết</a>
                    </div>
                </div>
            </div>`;
        });

        renderTarget.innerHTML = html;

        // Xử lý sự kiện Bỏ lưu
        renderTarget.querySelectorAll('.btn-remove-saved').forEach(btn => {
            btn.addEventListener('click', function() {
                const idx = parseInt(this.getAttribute('data-index'));
                let jobs = JSON.parse(localStorage.getItem("nygo_saved_jobs") || "[]");
                
                if (jobs[idx]) {
                    const removedJobTitle = jobs[idx].title;
                    
                    // Đồng bộ xóa cả bên nygo_bookmarks (nếu dùng chức năng đánh dấu bên trang vieclam.html)
                    let bookmarks = JSON.parse(localStorage.getItem("nygo_bookmarks") || "[]");
                    bookmarks = bookmarks.filter(t => t !== removedJobTitle);
                    localStorage.setItem('nygo_bookmarks', JSON.stringify(bookmarks));

                    // Xóa khỏi nygo_saved_jobs
                    jobs.splice(idx, 1);
                    localStorage.setItem('nygo_saved_jobs', JSON.stringify(jobs));
                    
                    // Render lại
                    renderSavedJobs();
                    
                    // Hiện toast thông báo
                    if (window.showHeaderToast) {
                        window.showHeaderToast("Đã xoá việc làm khỏi danh sách đã lưu.");
                    }
                }
            });
        });
    }

    // Render lần đầu
    renderSavedJobs();
});
