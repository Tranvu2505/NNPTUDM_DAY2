// Load dữ liệu từ db.json
async function loadProducts() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const containerEl = document.getElementById('productsContainer');
    const statsEl = document.getElementById('stats');

    try {
        // Fetch dữ liệu từ file db.json
        const response = await fetch('db.json');
        
        if (!response.ok) {
            throw new Error(`Lỗi tải file: ${response.statusText}`);
        }

        const products = await response.json();

        // Ẩn loading
        loadingEl.style.display = 'none';

        if (!Array.isArray(products) || products.length === 0) {
            errorEl.textContent = 'Không có dữ liệu sản phẩm';
            return;
        }

        // Hiển thị số liệu thống kê
        statsEl.innerHTML = `<strong>Tổng: ${products.length} sản phẩm</strong>`;

        // Render các sản phẩm
        const placeholderImg = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22280%22 height=%22200%22%3E%3Crect fill=%22%23ddd%22 width=%22280%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23999%22 font-family=%22sans-serif%22 font-size=%2214%22%3ENo Image%3C/text%3E%3C/svg%3E';
        
        containerEl.innerHTML = products.map(product => {
            const safeImg = (product.images?.[0] && product.images[0].startsWith('http'))
                ? product.images[0]
                : (product.category?.image || placeholderImg);

            return `
            <div class="product-card">
                <img src="${safeImg}"
                     alt="${product.title}"
                     class="product-image"
                     referrerpolicy="no-referrer"
                     crossorigin="anonymous"
                     onerror="this.onerror=null; this.src='${placeholderImg}';">
                <div class="product-content">
                    <div class="product-category">${product.category?.name || 'Khác'}</div>
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">$${product.price}</span>
                        <span class="product-date">${new Date(product.creationAt).toLocaleDateString('vi-VN')}</span>
                    </div>
                </div>
            </div>
            `;
        }).join('');

    } catch (error) {
        loadingEl.style.display = 'none';
        errorEl.textContent = `❌ Lỗi: ${error.message}`;
        console.error('Lỗi khi tải dữ liệu:', error);
    }
}

// Gọi hàm khi trang load
document.addEventListener('DOMContentLoaded', loadProducts);
