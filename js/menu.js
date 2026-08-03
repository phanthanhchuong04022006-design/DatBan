document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('menu-container');
    if (container) {
        fetch('data/menu.json')
            .then(response => response.json())
            .then(data => {
                container.innerHTML = data.map(item => `
                    <div style="background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                        <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 180px; object-fit: cover;">
                        <div style="padding: 15px;">
                            <h3 style="margin-bottom: 8px; color: #333;">${item.name}</h3>
                            <p style="font-size: 14px; color: #666; margin-bottom: 12px;">${item.description}</p>
                            <span style="font-weight: bold; color: #8B0000; font-size: 16px;">${item.price.toLocaleString()} đ</span>
                        </div>
                    </div>
                `).join('');
            })
            .catch(error => console.error('Lỗi tải dữ liệu thực đơn:', error));
    }
});