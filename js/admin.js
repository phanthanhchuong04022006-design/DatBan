document.addEventListener('DOMContentLoaded', () => {
    const bookingList = document.getElementById('admin-booking-list');

    function loadBookings() {
        let bookings = JSON.parse(localStorage.getItem('restaurant_bookings')) || [];

        if (bookings.length === 0) {
            if (bookingList) {
                bookingList.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 20px;">Chưa có đơn đặt bàn nào.</td></tr>`;
            }
            return;
        }

        if (bookingList) {
            bookingList.innerHTML = bookings.map((b, index) => `
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 12px;">#${b.id}</td>
                    <td style="padding: 12px;">${b.customerName}</td>
                    <td style="padding: 12px;">${b.phone}</td>
                    <td style="padding: 12px;"><strong style="color: #8B0000;">${b.tableNumber || 'Chưa chọn'}</strong></td>
                    <td style="padding: 12px;">${b.date} - ${b.time}</td>
                    <td style="padding: 12px;">${b.guests} khách</td>
                    <td style="padding: 12px;"><span style="background: #fff8e1; color: #f57f17; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;">${b.status}</span></td>
                    <td style="padding: 12px;">
                        <button onclick="confirmBooking(${index})" style="background: #2e7d32; color: #fff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; margin-right: 5px;">Duyệt</button>
                        <button onclick="deleteBooking(${index})" style="background: #c62828; color: #fff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Xóa</button>
                    </td>
                </tr>
            `).join('');
        }
    }

    loadBookings();

    window.confirmBooking = function(index) {
        let bookings = JSON.parse(localStorage.getItem('restaurant_bookings')) || [];
        bookings[index].status = 'Đã xác nhận';
        localStorage.setItem('restaurant_bookings', JSON.stringify(bookings));
        loadBookings();
    };

    window.deleteBooking = function(index) {
        let bookings = JSON.parse(localStorage.getItem('restaurant_bookings')) || [];
        bookings.splice(index, 1);
        localStorage.setItem('restaurant_bookings', JSON.stringify(bookings));
        loadBookings();
    };
});