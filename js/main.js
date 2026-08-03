document.addEventListener('DOMContentLoaded', () => {
    console.log('Website Đặt Bàn Nhà Hàng Hương Việt đã khởi chạy thành công!');
    
    // Xử lý hiệu ứng phụ cho giao diện chung nếu cần
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});