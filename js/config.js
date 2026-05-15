/**
 * Birthday Quest Configuration
 * 
 * Thay đổi thông tin bên dưới để tùy chỉnh cho người được chúc sinh nhật.
 * Khi deploy, bạn có thể thay đổi trực tiếp file này hoặc thêm ?name=xxx&date=dd/mm vào URL.
 */

const BIRTHDAY_CONFIG = {
    // Tên người sinh nhật
    name: "Người Đặc Biệt",
    
    // Ngày sinh (format: DD/MM)
    date: "15/06",
    
    // Thông điệp đặc biệt (hiển thị sau khi mở kho báu)
    message: "Chúc bạn một ngày sinh nhật thật tuyệt vời! 🎉",
    
    // Tiêu đề trang
    pageTitle: "Birthday Quest - Hành Trình Tìm Kho Báu"
};

// Đọc config từ URL params (override file config)
(function() {
    const params = new URLSearchParams(window.location.search);
    
    if (params.get('name')) {
        BIRTHDAY_CONFIG.name = decodeURIComponent(params.get('name'));
    }
    if (params.get('date')) {
        BIRTHDAY_CONFIG.date = decodeURIComponent(params.get('date'));
    }
    if (params.get('message')) {
        BIRTHDAY_CONFIG.message = decodeURIComponent(params.get('message'));
    }
    
    // Update page title
    document.title = BIRTHDAY_CONFIG.pageTitle;
})();

// Show config modal with Ctrl+Shift+B (for admin/owner)
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && e.key === 'B') {
        e.preventDefault();
        showConfigModal();
    }
});

function showConfigModal() {
    const modal = document.getElementById('config-modal');
    const nameInput = document.getElementById('config-name');
    const dateInput = document.getElementById('config-date');
    const messageInput = document.getElementById('config-message');
    
    nameInput.value = BIRTHDAY_CONFIG.name;
    messageInput.value = BIRTHDAY_CONFIG.message;
    
    // Convert DD/MM to date input format
    const parts = BIRTHDAY_CONFIG.date.split('/');
    if (parts.length === 2) {
        const year = new Date().getFullYear();
        dateInput.value = `${year}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
    }
    
    modal.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', function() {
    const btnSave = document.getElementById('btn-save-config');
    if (btnSave) {
        btnSave.addEventListener('click', function() {
            const name = document.getElementById('config-name').value;
            const date = document.getElementById('config-date').value;
            const message = document.getElementById('config-message').value;
            
            if (name) BIRTHDAY_CONFIG.name = name;
            if (date) {
                const d = new Date(date);
                BIRTHDAY_CONFIG.date = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
            }
            if (message) BIRTHDAY_CONFIG.message = message;
            
            // Generate URL with params
            const url = new URL(window.location.href.split('?')[0]);
            url.searchParams.set('name', BIRTHDAY_CONFIG.name);
            url.searchParams.set('date', BIRTHDAY_CONFIG.date);
            if (message) url.searchParams.set('message', BIRTHDAY_CONFIG.message);
            
            // Show generated URL
            const generatedUrl = url.toString();
            alert(`Đã lưu! Link để chia sẻ:\n\n${generatedUrl}`);
            
            // Update URL without reload
            window.history.replaceState({}, '', generatedUrl);
            
            document.getElementById('config-modal').classList.add('hidden');
        });
    }
});
