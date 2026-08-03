document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('booking-form');
    const dateInput = document.getElementById('date');

    // Thiết lập ngày tối thiểu là hôm nay cho ô chọn ngày
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Ngăn load lại trang mặc định của form

            const customerNameElem = document.getElementById('customerName');
            const phoneElem = document.getElementById('phone');
            const dateElem = document.getElementById('date');
            const timeElem = document.getElementById('time');
            const guestsElem = document.getElementById('guests');

            // Kiểm tra xem các phần tử có tồn tại không
            if (!customerNameElem || !phoneElem || !dateElem || !timeElem || !guestsElem) {
                console.error("Lỗi: Không tìm thấy một số input trong form đặt bàn!");
                alert("Đã xảy ra lỗi giao diện, vui lòng kiểm tra lại các trường nhập liệu.");
                return;
            }

            const newBooking = {
                id: Math.floor(1000 + Math.random() * 9000),
                customerName: customerNameElem.value.trim(),
                phone: phoneElem.value.trim(),
                date: dateElem.value,
                time: timeElem.value,
                guests: guestsElem.value,
                status: 'Chờ xác nhận'
            };

            // Lưu vào localStorage
            try {
                let bookings = JSON.parse(localStorage.getItem('restaurant_bookings')) || [];
                bookings.push(newBooking);
                localStorage.setItem('restaurant_bookings', JSON.stringify(bookings));
                
                // Chuyển hướng sang trang cảm ơn
                window.location.href = 'thankyou.html';
            } catch (error) {
                console.error("Lỗi lưu dữ liệu vào LocalStorage:", error);
                alert("Không thể lưu đơn đặt bàn. Vui lòng thử lại!");
            }
        });
    } else {
        console.warn("Không tìm thấy phần tử có id 'booking-form trên trang này.");
    }
});