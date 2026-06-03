document.addEventListener('DOMContentLoaded', function () {


    // ─── DỮ LIỆU VIỆC LÀM ───────────────────────────────────────────────────
    const allJobs = {
        1: [
            {
                logo: 'logo-nexus',
                title: 'Lập trình ứng dụng Java Backend',
                company: 'Tech Nexus',
                tags: ['Java', 'Spring Boot', 'MySQL'],
                location: 'TP.HCM', exp: '2 - 4 năm', type: 'Full - time', salary: '15 - 25 triệu',
                industry: 'Công nghệ thông tin',
                salaryMin: 15, salaryMax: 25
            },
            {
                logo: 'logo-brandify',
                title: 'Nhân viên Digital Marketing',
                company: 'Brandify',
                tags: ['SEO', 'Google Ads', 'Content'],
                location: 'Hà Nội', exp: '4 - 6 năm', type: 'Full - time', salary: '10 - 18 triệu',
                industry: 'Marketing',
                salaryMin: 10, salaryMax: 18
            },
            {
                logoUrl: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Nhân viên kinh doanh',
                company: 'XYZ Solutions',
                tags: ['Sales', 'CRM', 'B2B'],
                location: 'Đà Nẵng', exp: '2 - 4 năm', type: 'Part - time', salary: '8 - 15 triệu',
                industry: 'Kinh doanh',
                salaryMin: 8, salaryMax: 15
            },
            {
                logoUrl: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/OOOJ282BAf.png',
                title: 'UI/UX Designer',
                company: 'Creative VietNam',
                tags: ['Figma', 'Prototyping', 'Wireframe'],
                location: 'TP.HCM', exp: 'Trên 3 năm', type: 'Full - time', salary: '20 - 25 triệu',
                industry: 'Thiết kế',
                salaryMin: 20, salaryMax: 25
            },
            {
                logoUrl: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/eJXaJWUXKH.png',
                title: 'Data Analyst',
                company: 'DataMind',
                tags: ['Python', 'SQL', 'Power BI'],
                location: 'TP.HCM', exp: '4 - 6 năm', type: 'Freelance', salary: '15 - 20 triệu',
                industry: 'Công nghệ thông tin',
                salaryMin: 15, salaryMax: 20
            },
            {
                logoUrl: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/HFmtowdii0.png',
                title: 'Frontend Developer',
                company: 'NextVision',
                tags: ['ReactJS', 'TypeScript', 'TailwindCSS'],
                location: 'TP.HCM', exp: 'Trên 5 năm', type: 'Part - time', salary: '7 - 15 triệu',
                industry: 'Công nghệ thông tin',
                salaryMin: 7, salaryMax: 15
            }
        ],
        2: [
            {
                logoUrl: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Content Marketing Manager',
                company: 'Brandify Agency',
                tags: ['Content', 'Copywriting', 'Brand'],
                location: 'TP.HCM', exp: '3 - 5 năm', type: 'Full - time', salary: '18 - 30 triệu',
                industry: 'Marketing',
                salaryMin: 18, salaryMax: 30
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Performance Marketing Specialist',
                company: 'GrowthLab Vietnam',
                tags: ['Google Ads', 'Meta Ads', 'Analytics'],
                location: 'Hà Nội', exp: '2 - 4 năm', type: 'Full - time', salary: '15 - 22 triệu',
                industry: 'Marketing',
                salaryMin: 15, salaryMax: 22
            },
            {   
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Social Media Executive',
                company: 'Trendy Media',
                tags: ['Facebook', 'TikTok', 'Instagram'],
                location: 'TP.HCM', exp: '1 - 2 năm', type: 'Full - time', salary: '8 - 13 triệu',
                industry: 'Marketing',
                salaryMin: 8, salaryMax: 13
            },
            {   
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Brand Activation Coordinator',
                company: 'Unilever Vietnam',
                tags: ['BTL', 'Event', 'Campaign'],
                location: 'TP.HCM', exp: '2 - 3 năm', type: 'Full - time', salary: '12 - 18 triệu',
                industry: 'Marketing',
                salaryMin: 12, salaryMax: 18
            },
            {   
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'SEO/SEM Specialist',
                company: 'iClick Digital',
                tags: ['SEO', 'SEM', 'Keyword'],
                location: 'Đà Nẵng', exp: '1 - 3 năm', type: 'Full - time', salary: '10 - 16 triệu',
                industry: 'Marketing',
                salaryMin: 10, salaryMax: 16
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/HFmtowdii0.png',
                title: 'Marketing Intern (Thực tập sinh)',
                company: 'Lazada Vietnam',
                tags: ['Research', 'Report', 'Campaign'],
                location: 'TP.HCM', exp: 'Chưa có kinh nghiệm', type: 'Thực tập', salary: '3 - 5 triệu',
                industry: 'Marketing',
                salaryMin: 3, salaryMax: 5
            }
        ],
        3: [
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Chuyên viên Logistics quốc tế',
                company: 'VietLink Logistics',
                tags: ['Import/Export', 'Incoterms', 'Customs'],
                location: 'TP.HCM', exp: '3 - 5 năm', type: 'Full - time', salary: '20 - 30 triệu',
                industry: 'Logistics',
                salaryMin: 20, salaryMax: 30
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/HFmtowdii0.png',
                title: 'Nhân viên Kho vận (Warehouse Staff)',
                company: 'GHN Express',
                tags: ['WMS', 'Inventory', 'Forklift'],
                location: 'Bình Dương', exp: '1 - 2 năm', type: 'Full - time', salary: '8 - 12 triệu',
                industry: 'Logistics',
                salaryMin: 8, salaryMax: 12
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Freight Forwarding Officer',
                company: 'Maersk Vietnam',
                tags: ['Sea Freight', 'Air Freight', 'B/L'],
                location: 'TP.HCM', exp: '2 - 4 năm', type: 'Full - time', salary: '15 - 25 triệu',
                industry: 'Logistics',
                salaryMin: 15, salaryMax: 25
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/HFmtowdii0.png',
                title: 'Supply Chain Analyst',
                company: 'Samsung Vietnam',
                tags: ['ERP', 'SAP', 'Forecast'],
                location: 'Hà Nội', exp: '3 - 5 năm', type: 'Full - time', salary: '22 - 35 triệu',
                industry: 'Logistics',
                salaryMin: 22, salaryMax: 35
            },
            {   
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Nhân viên Giao nhận (Delivery Staff)',
                company: 'Ninja Van Vietnam',
                tags: ['Last-mile', 'Route Plan', 'COD'],
                location: 'Đà Nẵng', exp: 'Chưa có kinh nghiệm', type: 'Part - time', salary: '6 - 10 triệu',
                industry: 'Logistics',
                salaryMin: 6, salaryMax: 10
            },
            {   
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Customs Declaration Specialist',
                company: 'PanAsia Shipping',
                tags: ['HS Code', 'Customs', 'Tariff'],
                location: 'Hải Phòng', exp: '2 - 4 năm', type: 'Full - time', salary: '12 - 20 triệu',
                industry: 'Logistics',
                salaryMin: 12, salaryMax: 20
            }
        ],
        4: [
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Kế toán tổng hợp',
                company: 'Vingroup',
                tags: ['MISA', 'IFRS', 'Tax'],
                location: 'Hà Nội', exp: '3 - 5 năm', type: 'Full - time', salary: '15 - 22 triệu',
                industry: 'Kế toán / Tài chính',
                salaryMin: 15, salaryMax: 22
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Kiểm toán nội bộ (Internal Auditor)',
                company: 'KPMG Vietnam',
                tags: ['Audit', 'Risk', 'Compliance'],
                location: 'TP.HCM', exp: '2 - 5 năm', type: 'Full - time', salary: '20 - 35 triệu',
                industry: 'Kế toán / Tài chính',
                salaryMin: 20, salaryMax: 35
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/OOOJ282BAf.png',
                title: 'Chuyên viên Phân tích Tài chính',
                company: 'Techcombank',
                tags: ['Excel', 'Valuation', 'DCF'],
                location: 'TP.HCM', exp: '2 - 4 năm', type: 'Full - time', salary: '18 - 28 triệu',
                industry: 'Kế toán / Tài chính',
                salaryMin: 18, salaryMax: 28
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/OOOJ282BAf.png',
                title: 'Kế toán thuế (Tax Accountant)',
                company: 'Deloitte Vietnam',
                tags: ['VAT', 'CIT', 'Transfer Pricing'],
                location: 'Hà Nội', exp: '3 - 5 năm', type: 'Full - time', salary: '18 - 30 triệu',
                industry: 'Kế toán / Tài chính',
                salaryMin: 18, salaryMax: 30
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/o08XpGggU7.png',
                title: 'Thực tập sinh Kế toán',
                company: 'PwC Vietnam',
                tags: ['Excel', 'Bookkeeping', 'Report'],
                location: 'TP.HCM', exp: 'Chưa có kinh nghiệm', type: 'Thực tập', salary: '3 - 5 triệu',
                industry: 'Kế toán / Tài chính',
                salaryMin: 3, salaryMax: 5
            },
            {
                logoUrl:'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-05-25/OOOJ282BAf.png',
                title: 'Giám đốc Tài chính (CFO)',
                company: 'MoMo',
                tags: ['Fundraising', 'M&A', 'P&L'],
                location: 'TP.HCM', exp: 'Trên 5 năm', type: 'Full - time', salary: 'Thỏa thuận',
                industry: 'Kế toán / Tài chính',
                salaryMin: 50, salaryMax: 999
            }
        ]
    };

    // Gộp tất cả jobs cho việc filter toàn bộ
    const jobsAll = Object.values(allJobs).flat();

    // ─── HÀM TẠO CARD ───────────────────────────────────────────────────────
    const BOOKMARK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linejoin="round"><path d="M5 3h14a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>`;

    function buildCard(job) {
        const logoHtml = job.logoUrl
            ? `<div class="comp-logo" style="background:url('${job.logoUrl}') center/cover; border-radius:12px;"></div>`
            : `<div class="comp-logo ${job.logo || ''}"></div>`;
        const tagsHtml = job.tags.map(t => `<span class="skill-tag">${t}</span>`).join('');
        return `
        <div class="job-item-card">
            <div class="card-inner-top">
                ${logoHtml}
                <div class="comp-details">
                    <h3 class="job-name">${job.title}</h3>
                    <p class="company-text">${job.company}</p>
                    <div class="skill-tags-row">${tagsHtml}</div>
                    <div class="badge-row-info">
                        <span class="info-tag"><span class="icon-meta icon-meta-location"></span>${job.location}</span>
                        <span class="info-tag"><span class="icon-meta icon-meta-person"></span>${job.exp}</span>
                        <span class="info-tag"><span class="icon-meta icon-meta-clock"></span>${job.type}</span>
                    </div>
                </div>
                <div class="card-right-aside">
                    <div class="salary-bookmark-row">
                        <span class="salary-badge">${job.salary}</span>
                        <button class="btn-bookmark-job" aria-label="Lưu việc làm">${BOOKMARK_SVG}</button>
                    </div>
                    <button class="btn-apply-job-action">Ứng tuyển ngay</button>
                </div>
            </div>
        </div>`;
    }

    // ─── RENDER CARDS VÀO DOM ────────────────────────────────────────────────
    const JOBS_PER_PAGE = 6;
    let filteredJobs = [];      // lưu kết quả filter hiện tại
    let filterPage   = 1;       // trang hiện tại khi đang filter

    function renderCards(jobs, page) {
        const stack = document.getElementById('jobs-render-target');
        if (jobs.length === 0) {
            stack.innerHTML = `<div style="text-align:center;padding:40px 0;color:#888;font-family:var(--default-font-family);font-size:15px;">Không tìm thấy việc làm phù hợp.</div>`;
            renderFilterPagination(0, 1);
            return;
        }

        // Phân trang
        page = page || 1;
        const totalPages = Math.ceil(jobs.length / JOBS_PER_PAGE);
        page = Math.max(1, Math.min(page, totalPages));
        const start = (page - 1) * JOBS_PER_PAGE;
        const slice = jobs.slice(start, start + JOBS_PER_PAGE);

        stack.innerHTML = slice.map(buildCard).join('');
        // Khôi phục trạng thái bookmark từ localStorage
        var savedBookmarks = JSON.parse(localStorage.getItem('nygo_bookmarks') || '[]');
        stack.querySelectorAll('.btn-bookmark-job').forEach(function(btn) {
            var card = btn.closest('.job-item-card');
            var jobTitle = card && card.querySelector('.job-name') ? card.querySelector('.job-name').textContent.trim() : '';
            if (savedBookmarks.indexOf(jobTitle) !== -1) {
                btn.classList.add('saved');
            }
            btn.addEventListener('click', function () {
                this.classList.toggle('saved');
                var title = card && card.querySelector('.job-name') ? card.querySelector('.job-name').textContent.trim() : '';
                var bookmarks = JSON.parse(localStorage.getItem('nygo_bookmarks') || '[]');
                if (this.classList.contains('saved')) {
                    if (bookmarks.indexOf(title) === -1) bookmarks.push(title);
                } else {
                    bookmarks = bookmarks.filter(function(t) { return t !== title; });
                }
                localStorage.setItem('nygo_bookmarks', JSON.stringify(bookmarks));
            });
        });

        renderFilterPagination(totalPages, page);
    }

    // ─── PHÂN TRANG CHO KẾT QUẢ FILTER ──────────────────────────────────────
    function renderFilterPagination(totalPages, currentP) {
        const pagContainer = document.querySelector('.pagination-container-row');
        if (!pagContainer) return;

        if (!isFiltering || totalPages <= 1) {
            // Trả lại phân trang gốc (ẩn/hiện bình thường)
            pagContainer.style.display = '';
            // sync active button với currentPage
            document.querySelectorAll('.btn-pag-num').forEach(btn => {
                btn.classList.toggle('active', parseInt(btn.textContent) === currentPage);
            });
            return;
        }

        // Tạo HTML phân trang động cho filter
        let btns = '';
        for (let i = 1; i <= totalPages; i++) {
            btns += `<button class="btn-pag-num btn-filter-pag ${i === currentP ? 'active' : ''}" data-fp="${i}">${i}</button>`;
        }
        pagContainer.innerHTML = `
            <div class="pagination-left-btns">
                <button class="btn-pag-arrow btn-filter-pag" data-fp="${Math.max(1, currentP - 1)}">&laquo;</button>
                ${btns}
                <button class="btn-pag-arrow btn-filter-pag" data-fp="${Math.min(totalPages, currentP + 1)}">&raquo;</button>
            </div>
            <select class="select-per-page">
                <option>10/trang</option>
                <option>20/trang</option>
                <option>50/trang</option>
            </select>`;

        // Gán sự kiện cho các nút phân trang filter
        pagContainer.querySelectorAll('.btn-filter-pag').forEach(btn => {
            btn.addEventListener('click', function () {
                filterPage = parseInt(this.dataset.fp);
                renderCards(filteredJobs, filterPage);
                document.querySelector('.col-jobs-center-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }

    // ─── RENDER TRANG (không filter) ────────────────────────────────────────
    let currentPage = 1;
    let isFiltering = false;

    function renderPage(page) {
        isFiltering = false;
        filteredJobs = [];
        filterPage   = 1;
        const jobs = allJobs[page] || allJobs[1];
        renderCards(jobs);
        document.querySelectorAll('.btn-pag-num').forEach(btn => {
            btn.classList.toggle('active', parseInt(btn.textContent) === page);
        });
        currentPage = page;
    }

    // ─── LẤY GIÁ TRỊ BỘ LỌC ────────────────────────────────────────────────
    function getFilterValues() {
        const form = document.getElementById('sidebar-filter-form');

        // Dung querySelectorAll + index thay vi nth-of-type
        // (nth-of-type dem theo tag element, khong phai theo class -> lay sai)
        const selects = form.querySelectorAll('.select-block-item');
        const industry = selects[0] ? selects[0].value : '';
        const location  = selects[1] ? selects[1].value : '';

        const filterBlocks = form.querySelectorAll('.filter-block');
        const salaryChecked = [...(filterBlocks[2] ? filterBlocks[2].querySelectorAll('input[type=checkbox]:checked') : [])]
            .map(cb => cb.parentElement.textContent.trim());

        const expChecked = [...(filterBlocks[3] ? filterBlocks[3].querySelectorAll('input[type=checkbox]:checked') : [])]
            .map(cb => cb.parentElement.textContent.trim());

        const typeChecked = [...(filterBlocks[4] ? filterBlocks[4].querySelectorAll('input[type=checkbox]:checked') : [])]
            .map(cb => cb.parentElement.textContent.trim());

        return { industry, location, salaryChecked, expChecked, typeChecked };
    }

    // Chuẩn hoá địa điểm để match chính xác
    function normLocation(str) {
        if (!str) return '';
        let s = str.toLowerCase().trim();
        if (s.includes('hcm') || s.includes('hồ chí minh') || s.includes('ho chi minh')) return 'tphcm';
        return s;
    }

    // ─── LOGIC MATCH LƯƠNG ───────────────────────────────────────────────────
    // Mỗi checkbox tương ứng khoảng lương
    const SALARY_RANGES = {
        'Dưới 8 triệu':   { min: 0,  max: 8 },
        '8 - 15 triệu':   { min: 8,  max: 15 },
        '15 - 20 triệu':  { min: 15, max: 20 },
        'Trên 25 triệu':  { min: 25, max: 999 }
    };

    function matchSalary(job, salaryChecked) {
        if (salaryChecked.length === 0) return true;
        return salaryChecked.some(label => {
            const range = SALARY_RANGES[label];
            if (!range) return false;
            // Overlap: job.salaryMin <= range.max AND job.salaryMax >= range.min
            return job.salaryMin <= range.max && job.salaryMax >= range.min;
        });
    }

    // ─── LOGIC MATCH KINH NGHIỆM ────────────────────────────────────────────
    function matchExp(job, expChecked) {
        if (expChecked.length === 0) return true;
        const expLower = job.exp.toLowerCase();
        return expChecked.some(label => {
            const l = label.toLowerCase();
            if (l.includes('chưa có')) return expLower.includes('chưa có');
            if (l.includes('1 - 2'))   return expLower.includes('1') || expLower.includes('2');
            if (l.includes('3 - 5'))   return expLower.includes('3') || expLower.includes('4') || expLower.includes('5');
            if (l.includes('trên 5'))  return expLower.includes('trên');
            return false;
        });
    }

    // ─── LOGIC MATCH LOẠI HÌNH ──────────────────────────────────────────────
    function matchType(job, typeChecked) {
        if (typeChecked.length === 0) return true;
        return typeChecked.some(label =>
            job.type.toLowerCase().replace(/\s/g,'').includes(label.toLowerCase().replace(/\s/g,''))
        );
    }

    // ─── ÁP DỤNG BỘ LỌC ────────────────────────────────────────────────────
    function applyFilter() {
        const { industry, location, salaryChecked, expChecked, typeChecked } = getFilterValues();

        const hasAnyFilter =
            (industry && industry !== 'Tất cả ngành nghề') ||
            (location && location !== 'Tất cả địa điểm') ||
            salaryChecked.length > 0 || expChecked.length > 0 || typeChecked.length > 0;

        if (!hasAnyFilter) {
            // Không có filter → render trang hiện tại
            renderPage(currentPage);
            return;
        }

        isFiltering = true;
        const filtered = jobsAll.filter(job => {
            if (industry && industry !== 'Tất cả ngành nghề' && job.industry !== industry) return false;
            if (location && location !== 'Tất cả địa điểm' && normLocation(job.location) !== normLocation(location)) return false;
            if (!matchSalary(job, salaryChecked)) return false;
            if (!matchExp(job, expChecked)) return false;
            if (!matchType(job, typeChecked)) return false;
            return true;
        });

        filteredJobs = filtered;
        filterPage   = 1;
        renderCards(filteredJobs, 1);

        // Cập nhật số lượng kết quả
        const indicator = document.querySelector('.jobs-matched-indicator');
        if (indicator) {
            indicator.textContent = `${filtered.length} việc làm phù hợp`;
        }
    }

    // ─── XÓA BỘ LỌC ─────────────────────────────────────────────────────────
    document.querySelector('.btn-clear-filter').addEventListener('click', function () {
        const form = document.getElementById('sidebar-filter-form');

        // Reset tất cả select về option đầu
        form.querySelectorAll('select').forEach(sel => sel.selectedIndex = 0);

        // Bỏ chọn tất cả checkbox
        form.querySelectorAll('input[type=checkbox]').forEach(cb => cb.checked = false);

        // Restore indicator
        const indicator = document.querySelector('.jobs-matched-indicator');
        if (indicator) indicator.textContent = '8.500+ việc làm phù hợp';

        // Render lại trang hiện tại
        renderPage(currentPage);
    });

    // ─── NÚT ÁP DỤNG BỘ LỌC ────────────────────────────────────────────────
    document.getElementById('sidebar-filter-form').addEventListener('submit', function (e) {
        e.preventDefault();
        applyFilter();
    });

    // ─── PHÂN TRANG ─────────────────────────────────────────────────────────
    document.querySelectorAll('.btn-pag-num').forEach(btn => {
        btn.addEventListener('click', function () {
            if (!isFiltering) renderPage(parseInt(this.textContent));
        });
    });

    document.querySelectorAll('.btn-pag-arrow').forEach(btn => {
        btn.addEventListener('click', function () {
            if (isFiltering) return;
            const isNext = this.innerHTML.includes('»');
            const newPage = isNext ? Math.min(currentPage + 1, 4) : Math.max(currentPage - 1, 1);
            renderPage(newPage);
        });
    });

    // ─── SẮP XẾP ────────────────────────────────────────────────────────────
    document.querySelector('.btn-sort-trigger').addEventListener('click', function () {
        const stack = document.getElementById('jobs-render-target');
        const cards = Array.from(stack.querySelectorAll('.job-item-card'));
        const bookmarked = cards.filter(c => c.querySelector('.btn-bookmark-job.saved'));
        const normal     = cards.filter(c => !c.querySelector('.btn-bookmark-job.saved'));
        [...bookmarked, ...normal].forEach(card => stack.appendChild(card));
    });


// =========================================================
// REQUIRE LOGIN ACTIONS
// =========================================================

// Nút "Áp dụng bộ lọc"
const filterForm = document.getElementById('sidebar-filter-form');

if (filterForm) {

    filterForm.addEventListener('submit', function (e) {

        if (!NygoAuth.isLoggedIn()) {

            e.preventDefault();

            NygoAuth.redirectToLogin();

            return;
        }
    });
}

// Nút "Tìm kiếm" — handled by applyHeroSearch() above

// Nút "Ứng tuyển ngay"
document.addEventListener('click', function (e) {

    const applyBtn = e.target.closest('.btn-apply-job-action');

    if (!applyBtn) return;

    if (!NygoAuth.isLoggedIn()) {
        e.preventDefault();
        NygoAuth.redirectToLogin();
        return;
    }

    window.location.href = "chitiettuyendung.html";
});



    // ─── SEARCH BAR (hero) ──────────────────────────────────────────────────
    const HERO_SALARY_RANGES = {
        'Dưới 8 triệu':   { min: 0,  max: 8 },
        '8 - 15 triệu':   { min: 8,  max: 15 },
        '15 - 25 triệu':  { min: 15, max: 25 },
        'Trên 25 triệu':  { min: 25, max: 999 }
    };

    function applyHeroSearch() {
        const bar        = document.querySelector('.main-search-bar');
        const keyword    = bar.querySelector('.input-keyword input').value.trim().toLowerCase();
        const selects    = bar.querySelectorAll('.input-select select');
        const industry   = selects[0] ? selects[0].value : '';
        const location   = selects[1] ? selects[1].value : '';
        const salaryLbl  = selects[2] ? selects[2].value : '';

        const hasAny = keyword || 
            (industry  && industry  !== 'Chọn ngành nghề') ||
            (location  && location  !== 'Chọn địa điểm')  ||
            (salaryLbl && salaryLbl !== 'Mức lương');

        if (!hasAny) { renderPage(currentPage); return; }

        isFiltering = true;
        const keywords = keyword ? keyword.split(/\s+/).filter(w => w.length > 0) : [];

        const scoredJobs = jobsAll.map(job => {
            let score = 0;
            let isValid = true;

            // Kiểm tra các trường select cứng (Ngành nghề, Địa điểm, Mức lương)
            if (industry && industry !== 'Chọn ngành nghề' && job.industry !== industry) isValid = false;
            if (location && location !== 'Chọn địa điểm' && normLocation(job.location) !== normLocation(location)) isValid = false;
            if (salaryLbl && salaryLbl !== 'Mức lương') {
                const range = HERO_SALARY_RANGES[salaryLbl];
                if (range && !(job.salaryMin <= range.max && job.salaryMax >= range.min)) isValid = false;
            }

            // Chấm điểm theo từ khóa (match sát nhất)
            if (keyword && isValid) {
                const titleStr = job.title.toLowerCase();
                const compStr = job.company.toLowerCase();
                const tagsStr = (job.tags || []).join(' ').toLowerCase();
                const fullStr = titleStr + ' ' + compStr + ' ' + tagsStr;

                if (fullStr.includes(keyword)) {
                    score += 100; // Trùng khớp nguyên cụm từ
                } else {
                    let matchedCount = 0;
                    keywords.forEach(w => {
                        if (titleStr.includes(w)) { score += 20; matchedCount++; }
                        else if (tagsStr.includes(w)) { score += 10; matchedCount++; }
                        else if (compStr.includes(w)) { score += 5; matchedCount++; }
                    });
                    // Bắt buộc phải khớp ít nhất 1 từ trong khóa tìm kiếm
                    if (matchedCount === 0) isValid = false;
                }
            } else if (isValid) {
                score = 1; // Base score nếu không có keyword
            }

            return { job, score, isValid };
        });

        // Lọc các kết quả hợp lệ và sắp xếp theo độ phù hợp (score giảm dần)
        const filtered = scoredJobs
            .filter(item => item.isValid && item.score > 0)
            .sort((a, b) => b.score - a.score)
            .map(item => item.job);

        filteredJobs = filtered;
        filterPage   = 1;
        renderCards(filteredJobs, 1);

        const indicator = document.querySelector('.jobs-matched-indicator');
        if (indicator) indicator.textContent = `${filtered.length} việc làm phù hợp`;

        // Đồng bộ dữ liệu sang Sidebar Bộ lọc để người dùng dễ nhìn thấy
        const form = document.getElementById('sidebar-filter-form');
        if (form) {
            const sidebarSelects = form.querySelectorAll('.select-block-item');
            if (industry && industry !== 'Chọn ngành nghề' && sidebarSelects[0]) sidebarSelects[0].value = industry;
            if (location && location !== 'Chọn địa điểm' && sidebarSelects[1]) {
                // Map lại text cho đúng với sidebar vì option có thể khác xíu
                Array.from(sidebarSelects[1].options).forEach(opt => {
                    if (normLocation(opt.value) === normLocation(location)) sidebarSelects[1].value = opt.value;
                });
            }
        }

        // Scroll xuống danh sách
        document.querySelector('.col-jobs-center-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Bấm nút Tìm kiếm
    document.querySelector('.btn-search-trigger').addEventListener('click', function (e) {
        if (!NygoAuth.isLoggedIn()) { NygoAuth.redirectToLogin(); return; }
        applyHeroSearch();
    });

    // Nhấn Enter trong ô keyword
    document.querySelector('.input-keyword input').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            if (!NygoAuth.isLoggedIn()) { NygoAuth.redirectToLogin(); return; }
            applyHeroSearch();
        }
    });

    // ─── RENDER TRANG 1 KHI TẢI ─────────────────────────────────────────────
    renderPage(1);
});