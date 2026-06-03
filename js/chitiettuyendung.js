/* =============================================
   js/chitiettuyendung.js
   Nygo – Chi tiết tuyển dụng
   ============================================= */

(function () {
    'use strict';

    // ==================
    //  INIT MODAL LOGIC (WAIT FOR FOOTER TO LOAD)
    // ==================
    function initModalLogic() {
        const applyForm        = document.getElementById('applyForm');
        const modalEl          = document.getElementById('applyModal');
        const modalFormBody    = document.getElementById('modalFormBody');
        const modalSuccessBody = document.getElementById('modalSuccessBody');
        
        // Form fields
        const fieldName        = document.getElementById('fullName');
        const fieldEmail       = document.getElementById('email');
        const fieldPhone       = document.getElementById('phone');
        const fieldFile        = document.getElementById('cvFile');
        const fileError        = document.getElementById('fileError');
        
        // File UI
        const dropZone         = document.getElementById('dropZone');
        const browseBtn        = document.getElementById('browseBtn');
        const filePreview      = document.getElementById('filePreview');
        const fileNameText     = document.getElementById('fileNameText');
        const removeFileBtn    = document.getElementById('removeFile');
        
        // Submit button
        const btnSubmitText    = document.getElementById('btnSubmitText');
        const btnSubmitLoading = document.getElementById('btnSubmitLoading');
        const btnSubmit        = document.getElementById('btnSubmit');

        if (!modalEl || modalEl.dataset.initialized) return;
        modalEl.dataset.initialized = "true";

        // DI CHUYỂN MODAL RA NGOÀI BODY ĐỂ TRÁNH BỊ MỜ BỞI BACKDROP
        document.body.appendChild(modalEl);

        let selectedFile = null;

        // Reset modal khi mở
        modalEl.addEventListener('show.bs.modal', () => {
            if (applyForm) applyForm.reset();
            if (applyForm) applyForm.classList.remove('was-validated');
            clearFileUI();
            if (modalFormBody) modalFormBody.style.display    = '';
            if (modalSuccessBody) modalSuccessBody.style.display = 'none';
            setLoading(false);
        });

        const ACCEPTED_TYPES = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];
        const MAX_MB = 5;

        if (browseBtn) browseBtn.addEventListener('click', () => fieldFile.click());

        if (dropZone) {
            dropZone.addEventListener('click', (e) => {
                if (e.target === dropZone || e.target.classList.contains('drop-text') ||
                    e.target.classList.contains('drop-icon') || e.target.tagName === 'I') {
                    fieldFile.click();
                }
            });
            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropZone.classList.add('drag-over');
            });
            dropZone.addEventListener('dragleave', () => {
                dropZone.classList.remove('drag-over');
            });
            dropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropZone.classList.remove('drag-over');
                if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
            });
        }

        if (fieldFile) {
            fieldFile.addEventListener('change', () => {
                if (fieldFile.files.length) handleFile(fieldFile.files[0]);
            });
        }

        function handleFile(file) {
            if (dropZone) dropZone.classList.remove('is-invalid');
            if (fileError) fileError.style.display = 'none';

            if (!ACCEPTED_TYPES.includes(file.type)) {
                showFileError('Chỉ chấp nhận file PDF, DOC hoặc DOCX.');
                return;
            }
            if (file.size > MAX_MB * 1024 * 1024) {
                showFileError(`File quá lớn. Tối đa ${MAX_MB}MB.`);
                return;
            }
            selectedFile = file;
            if (fileNameText) fileNameText.textContent = file.name;
            if (filePreview) filePreview.classList.remove('d-none');
        }

        function showFileError(msg) {
            selectedFile = null;
            if (fieldFile) fieldFile.value = '';
            if (fileError) {
                fileError.textContent = msg;
                fileError.style.display = 'block';
            }
            if (dropZone) dropZone.classList.add('is-invalid');
            if (filePreview) filePreview.classList.add('d-none');
        }

        function clearFileUI() {
            selectedFile  = null;
            if (fieldFile) fieldFile.value = '';
            if (filePreview) filePreview.classList.add('d-none');
            if (fileNameText) fileNameText.textContent = '';
            if (dropZone) dropZone.classList.remove('is-invalid', 'drag-over');
            if (fileError) fileError.style.display = 'none';
        }

        if (removeFileBtn) {
            removeFileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                clearFileUI();
            });
        }

        function validateForm() {
            let valid = true;
            if (applyForm) applyForm.classList.add('was-validated');

            if (fieldName && !fieldName.value.trim()) { fieldName.classList.add('is-invalid'); valid = false; }
            if (fieldEmail && (!fieldEmail.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldEmail.value))) {
                fieldEmail.classList.add('is-invalid'); valid = false;
            }
            if (fieldPhone && (!fieldPhone.value.trim() || !/^[0-9\s\+\-]{7,15}$/.test(fieldPhone.value))) {
                fieldPhone.classList.add('is-invalid'); valid = false;
            }
            if (!selectedFile) {
                showFileError('Vui lòng tải lên file CV của bạn.');
                valid = false;
            }
            return valid;
        }

        [fieldName, fieldEmail, fieldPhone].forEach(el => {
            if (!el) return;
            el.addEventListener('input', () => el.classList.remove('is-invalid'));
        });

        function setLoading(on) {
            if (!btnSubmit) return;
            btnSubmit.disabled = on;
            if (btnSubmitText) btnSubmitText.style.display = on ? 'none' : '';
            if (btnSubmitLoading) btnSubmitLoading.style.display = on ? '' : 'none';
        }

        if (applyForm) {
            applyForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (!validateForm()) return;

                setLoading(true);
                await submitApplication({
                    name:        fieldName.value.trim(),
                    email:       fieldEmail.value.trim(),
                    phone:       fieldPhone.value.trim(),
                    experience:  document.getElementById('experience')?.value || '',
                    coverLetter: document.getElementById('coverLetter')?.value.trim() || '',
                    file:        selectedFile,
                });

                setLoading(false);
                if (modalFormBody) modalFormBody.style.display = 'none';
                if (modalSuccessBody) modalSuccessBody.style.display = '';
            });
        }
        
        function submitApplication(data) {
            console.log('[Nygo] Nộp hồ sơ:', data.name, '|', data.email, '| CV:', data.file?.name);
            return new Promise(resolve => setTimeout(resolve, 1800));
        }
    }

    // ==================
    //  LƯU TIN (toggle)
    // ==================
    const btnSave = document.getElementById('btnSave');
    if (btnSave) {
        const jobTitleEl = document.querySelector('.job-title');
        const companyEl = document.querySelector('.company-card h5');
        const jobTitle = jobTitleEl ? jobTitleEl.textContent.trim() : 'Việc làm';
        const company = companyEl ? companyEl.textContent.trim() : '';
        const jobUrl = window.location.pathname.split('/').pop() || 'chitiettuyendung.html';
        
        let savedJobs = [];
        try { savedJobs = JSON.parse(localStorage.getItem('nygo_saved_jobs') || '[]'); } catch(e) {}
        
        let isSaved = savedJobs.some(j => j.title === jobTitle && j.company === company);
        
        if (isSaved) {
            btnSave.classList.add('saved');
            btnSave.innerHTML = '<i class="fa-solid fa-heart me-2 text-danger"></i>Đã lưu';
        }

        btnSave.addEventListener('click', () => {
            isSaved = !isSaved;
            try { savedJobs = JSON.parse(localStorage.getItem('nygo_saved_jobs') || '[]'); } catch(e) {}

            if (isSaved) {
                btnSave.classList.add('saved');
                btnSave.innerHTML = '<i class="fa-solid fa-heart me-2 text-danger"></i>Đã lưu';
                if (!savedJobs.some(j => j.title === jobTitle && j.company === company)) {
                    savedJobs.push({ title: jobTitle, company: company, url: jobUrl });
                }
                if (window.showHeaderToast) window.showHeaderToast('Bạn đã lưu việc làm: ' + jobTitle);
            } else {
                btnSave.classList.remove('saved');
                btnSave.innerHTML = '<i class="fa-regular fa-heart me-2"></i>Lưu tin';
                savedJobs = savedJobs.filter(j => !(j.title === jobTitle && j.company === company));
                if (window.showHeaderToast) window.showHeaderToast('Đã bỏ lưu việc làm: ' + jobTitle);
            }
            
            localStorage.setItem('nygo_saved_jobs', JSON.stringify(savedJobs));
        });
    }

    // Dùng MutationObserver để theo dõi khi footer được load xong và inject modal vào DOM
    const observer = new MutationObserver((mutations) => {
        if (document.getElementById('applyModal')) {
            initModalLogic();
            observer.disconnect(); // Chỉ cần chạy 1 lần
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Khởi tạo luôn nếu modal đã có sẵn
    if (document.getElementById('applyModal')) {
        initModalLogic();
        observer.disconnect();
    }

})();