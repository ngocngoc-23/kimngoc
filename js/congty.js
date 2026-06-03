// ============================================================
// congty.js — Trang danh sách công ty nổi bật
// Sử dụng jQuery cho filter/search
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

    // ─── LOAD HEADER + FOOTER ────────────────────────────────────────────────
    fetch('header.html')
        .then(r => r.text())
        .then(html => {
            document.getElementById('header-container').innerHTML = html;
        });

    fetch('footer.html')
        .then(r => r.text())
        .then(html => {
            document.getElementById('footer-container').innerHTML = html;
        });

    // ─── DỮ LIỆU CÔNG TY ─────────────────────────────────────────────────────
    const allCompanies = [
        {
            banner: "img/banner_v.png", logo: "img/vv.png",
            name: "CÔNG TY CỔ PHẦN NGƯỜI BẠN VÀNG",
            desc: "Chuỗi cầm đồ toàn quốc Người Bạn Vàng được thành lập từ năm 2017, hoạt động chuyên sâu trong lĩnh vực cầm đồ và kiểm định các tài sản giá trị cao như trang sức, kim cương, túi xách hàng hiệu, đồng hồ cao cấp... Với định hướng minh bạch và chuyên nghiệp, Người Bạn Vàng không ngừng nâng cao chất lượng dịch vụ."
        },
        {
            banner: "img/vvv.png", logo: "img/vitel.png",
            name: "TẬP ĐOÀN CÔNG NGHIỆP - VIỄN THÔNG QUÂN ĐỘI (VIETTEL)",
            desc: "Tập đoàn Viễn thông Quân đội Viettel - giữ vững vị thế Nơi làm việc tốt nhất Việt Nam trong 05 năm liên tiếp trong ngành Viễn thông, Hạ tầng, IT. Là nhà cung cấp dịch vụ số toàn cầu, luôn đi đầu trong đổi mới sáng tạo."
        },
        {
            banner: "img/bann.png", logo: "img/dg.png",
            name: "CÔNG TY TNHH DIGI-TEXX",
            desc: "DIGI-TEXX là công ty có 100% vốn đầu tư từ Đức, thành lập vào năm 2002, chuyên về lĩnh vực CNTT & BPO. Có trụ sở tại Công viên phần mềm Quang Trung - TP.HCM và văn phòng tại Fukuoka, Nhật Bản."
        },
        {
            banner: "img/ban_ohvn.png", logo: "img/ohvn.png",
            name: "CÔNG TY CỔ PHẦN OPEN HEALTHCARE VIỆT NAM",
            desc: "Open Healthcare Việt Nam mang đến dịch vụ K-Medical với mục tiêu chung tay nâng cao sức khỏe người dân Việt Nam, đưa dịch vụ chăm sóc tốt nhất và công nghệ chẩn đoán hàng đầu từ Hàn Quốc."
        },
        {
            banner: "img/banner hs.png", logo: "img/11111.jpg",
            name: "CÔNG TY CỔ PHẦN TẬP ĐOÀN HOA SEN",
            desc: "Tập đoàn Hoa Sen thành lập ngày 08/08/2001 với giá trị cốt lõi Trung thực - Cộng đồng - Phát triển. Doanh nghiệp hàng đầu trong lĩnh vực sản xuất và kinh doanh Tôn - Thép tại Việt Nam."
        },
        {
            banner: "img/a soc banner.png", logo: "img/a soc.png",
            name: "CÔNG TY TNHH A SÓC",
            desc: "A Sóc Logistics thành lập tháng 12/2017, chuyên vận chuyển hàng hóa Bắc Trung Nam. Hơn 600 nhân viên, 400 xe các loại và hệ thống kho bãi trải dài toàn quốc."
        },
        {
            banner: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=FPT+Software&background=FF6B00&color=fff&size=128&bold=true",
            name: "CÔNG TY CỔ PHẦN FPT SOFTWARE",
            desc: "FPT Software là công ty thành viên Tập đoàn FPT, cung cấp dịch vụ và giải pháp CNTT cho doanh nghiệp toàn cầu. Hơn 27.000 nhân viên tại 29 quốc gia — một trong những công ty IT lớn nhất Việt Nam."
        },
        {
            banner: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Vingroup&background=0055A5&color=fff&size=128&bold=true",
            name: "TẬP ĐOÀN VINGROUP",
            desc: "Vingroup là tập đoàn kinh tế tư nhân lớn nhất Việt Nam, hoạt động đa ngành từ bất động sản, công nghệ, giáo dục, y tế đến ô tô. Không ngừng tìm kiếm nhân lực chất lượng cao."
        },
        {
            banner: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Momo&background=A50064&color=fff&size=128&bold=true",
            name: "CÔNG TY CỔ PHẦN MSERVICE (MOMO)",
            desc: "MoMo là ví điện tử hàng đầu Việt Nam với hơn 31 triệu người dùng. Cung cấp đa dạng dịch vụ tài chính số từ thanh toán, chuyển tiền đến đầu tư và bảo hiểm."
        },
        {
            banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Shopee&background=EE4D2D&color=fff&size=128&bold=true",
            name: "CÔNG TY TNHH SHOPEE VIỆT NAM",
            desc: "Shopee là nền tảng thương mại điện tử hàng đầu Đông Nam Á. Tại Việt Nam, Shopee phát triển mạnh với hàng triệu người dùng và nhà bán hàng."
        },
        {
            banner: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Grab&background=00B14F&color=fff&size=128&bold=true",
            name: "CÔNG TY TNHH GRAB VIỆT NAM",
            desc: "Grab là siêu ứng dụng hàng đầu Đông Nam Á, cung cấp các dịch vụ giao thông, giao đồ ăn, thanh toán và dịch vụ tài chính tại hơn 20 tỉnh thành Việt Nam."
        },
        {
            banner: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=VNG&background=1A73E8&color=fff&size=128&bold=true",
            name: "CÔNG TY CỔ PHẦN VNG",
            desc: "VNG Corporation là công ty công nghệ hàng đầu Việt Nam, thành lập 2004. Sở hữu Zalo, ZaloPay, game online và không ngừng đầu tư vào nghiên cứu công nghệ mới."
        },
        {
            banner: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Techcombank&background=E30613&color=fff&size=128&bold=true",
            name: "NGÂN HÀNG TECHCOMBANK",
            desc: "Techcombank là một trong những ngân hàng tư nhân lớn và uy tín nhất Việt Nam với hơn 12.000 nhân viên và 315 chi nhánh trên toàn quốc."
        },
        {
            banner: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Unilever&background=1F5AA3&color=fff&size=128&bold=true",
            name: "CÔNG TY TNHH UNILEVER VIỆT NAM",
            desc: "Unilever Việt Nam — hơn 30 năm hoạt động với các thương hiệu đình đám như OMO, Dove, Knorr. Cam kết phát triển bền vững và tạo ra giá trị cho cộng đồng."
        },
        {
            banner: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Samsung&background=1428A0&color=fff&size=128&bold=true",
            name: "CÔNG TY TNHH SAMSUNG ELECTRONICS VIỆT NAM",
            desc: "Samsung Việt Nam — nhà đầu tư nước ngoài lớn nhất tại Việt Nam, vốn đầu tư hơn 20 tỷ USD, tạo ra hơn 100.000 việc làm và đào tạo nhân lực chất lượng cao."
        },
        {
            banner: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Tiki&background=1A94FF&color=fff&size=128&bold=true",
            name: "CÔNG TY CỔ PHẦN TIKI",
            desc: "Tiki là sàn thương mại điện tử hàng đầu Việt Nam, nổi tiếng với dịch vụ giao hàng nhanh TikiNOW. Thành lập năm 2010, cung cấp hàng triệu sản phẩm đa dạng."
        },
        {
            banner: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=Lazada&background=F57224&color=fff&size=128&bold=true",
            name: "CÔNG TY TNHH LAZADA VIỆT NAM",
            desc: "Lazada — nền tảng thương mại điện tử thuộc Alibaba Group, kết nối hàng triệu người mua và người bán tại Việt Nam. Luôn tìm kiếm nhân tài đam mê công nghệ."
        },
        {
            banner: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
            logo: "https://ui-avatars.com/api/?name=KPMG&background=00338D&color=fff&size=128&bold=true",
            name: "CÔNG TY TNHH KPMG VIỆT NAM",
            desc: "KPMG Việt Nam — thành viên mạng lưới KPMG toàn cầu, cung cấp dịch vụ kiểm toán, thuế và tư vấn doanh nghiệp với hơn 1.500 chuyên gia tại Việt Nam."
        },
    ];

    // ─── PAGINATION & FILTER (JQUERY) ────────────────────────────────────────
    const PER_PAGE = 6;
    let currentPage = 1;
    let filteredData = [...allCompanies];

    function buildCard(c) {
        const isHoaSen = c.name.includes("HOA SEN");

            return `
            <div
                class="col-12 col-md-6 col-lg-4 d-flex company-col"
                ${isHoaSen ? 'id="hoaSenCard"' : ''}
            >
                <div class="company-card w-100 h-100">

                    <div
                        class="card-banner"
                        style="background-image:url('${c.banner}')">
                    </div>

                    <div class="company-logo">
                        <img
                            src="${c.logo}"
                            alt="${c.name}"
                            style="width:80%;height:80%;object-fit:contain;"
                        >
                    </div>

                    <div class="card-body-content">
                        <h3 class="company-name">${c.name}</h3>
                        <p class="company-desc">${c.desc}</p>
                    </div>

                </div>
            </div>`;
    }

    function renderPage(page) {
        currentPage = page;
        const total = Math.ceil(filteredData.length / PER_PAGE);
        const start = (page - 1) * PER_PAGE;
        const slice = filteredData.slice(start, start + PER_PAGE);

        $('#company-grid').html(slice.length ? slice.map(buildCard).join('') :
            '<div class="col-12 text-center py-5" style="font-family:var(--default-font-family);color:#888;">Không tìm thấy công ty phù hợp.</div>'
        );

        // Cập nhật đếm kết quả
        const kw = $('#company-search').val().trim();
        $('#company-count').text(kw ? `Tìm thấy ${filteredData.length} công ty.` : '');

        renderPagination(total, page);
         // Gắn click cho card Hoa Sen sau khi render
        const hoaSenCard = document.getElementById("hoaSenCard");

        if (hoaSenCard) {

            hoaSenCard.style.cursor = "pointer";

            hoaSenCard.addEventListener("click", function () {
                window.location.href = "chitietcongty.html";
            });
        }
    }

    function renderPagination(total, current) {
        const $pag = $('.pagination-container-row');
        if (!$pag.length) return;

        if (total <= 1) { $pag.hide(); return; }
        $pag.show();

        let html = `<button class="btn-pag-arrow" data-dir="prev" ${current===1?'disabled':''}>«</button>`;
        for (let i = 1; i <= total; i++) {
            html += `<button class="btn-pag-num ${i===current?'active':''}" data-page="${i}">${i}</button>`;
        }
        html += `<button class="btn-pag-arrow" data-dir="next" ${current===total?'disabled':''}>»</button>`;
        $pag.html(html);

        // Bind events
        $pag.find('.btn-pag-num').on('click', function () {
            renderPage(parseInt($(this).data('page')));
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        $pag.find('.btn-pag-arrow').on('click', function () {
            if ($(this).attr('disabled') !== undefined) return;
            const dir = $(this).data('dir');
            renderPage(dir === 'next' ? currentPage + 1 : currentPage - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ─── JQUERY SEARCH / FILTER ───────────────────────────────────────────────
    function applyFilter() {
        const kw = $('#company-search').val().trim().toLowerCase();
        filteredData = kw
            ? allCompanies.filter(c =>
                c.name.toLowerCase().includes(kw) ||
                c.desc.toLowerCase().includes(kw))
            : [...allCompanies];
        renderPage(1);
    }
    // ─────────────────────────────────────────
    // EVENT SEARCH
    // ─────────────────────────────────────────
    $(document).ready(function () {
        $('#company-search-btn').on('click', applyFilter);
        $('#company-search').on('keydown', function (e) {
            if (e.key === 'Enter') applyFilter();
        });
        $('#company-clear-btn').on('click', function () {
            $('#company-search').val('');
            applyFilter();
        });
    });

    // ─── KHỞI ĐỘNG ───────────────────────────────────────────────────────────
    renderPage(1);

});