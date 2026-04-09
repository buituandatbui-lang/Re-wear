document.addEventListener("DOMContentLoaded", function() {
    const productContainer = document.getElementById('product-container');
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        productContainer.innerHTML = '<div class="py-5 text-center text-danger">Không tìm thấy sản phẩm. <a href="shop.html">Quay lại danh sách</a></div>';
        return;
    }

    fetch('assets/data/products.json')
        .then(response => response.json())
        .then(data => {
            const product = data.find(p => p.id == productId);
            if (product) {
                renderProductDetail(product);
            } else {
                productContainer.innerHTML = '<div class="py-5 text-center text-danger">Sản phẩm không tồn tại. <a href="shop.html">Quay lại danh sách</a></div>';
            }
        })
        .catch(error => {
            console.error('Error fetching product:', error);
            productContainer.innerHTML = '<div class="py-5 text-center text-danger">Không thể tải dữ liệu sản phẩm.</div>';
        });

    function renderProductDetail(product) {
        let badgeClass = '';
        if(product.grade === 'A') badgeClass = 'badge-a';
        else if(product.grade === 'B') badgeClass = 'badge-b';
        else if(product.grade === 'C') badgeClass = 'badge-c';

        // Additional mock mock data for detail
        let mockupDescription = `Phong cách cổ điển, dễ dàng phối hợp với nhiều phụ kiện khác. Được làm từ chất liệu bền bỉ và thoải mái khi mặc. Đây là món đồ mang tính biểu tượng không thể thiếu trong tủ đồ của bất kỳ sinh viên VHU nào yêu thích phong cách thời trang bền vững.`;

        productContainer.innerHTML = `
            <div class="row g-0">
                <div class="col-md-6 col-lg-5">
                    <div class="position-relative h-100">
                        <img src="${product.image}" class="img-fluid w-100 h-100 object-fit-cover" alt="${product.name}" style="min-height: 400px;">
                        <span class="badge ${badgeClass} position-absolute top-0 start-0 m-3 px-3 py-2 fs-6 shadow-sm">
                            Hạng ${product.grade}
                        </span>
                    </div>
                </div>
                <div class="col-md-6 col-lg-7 p-4 p-md-5 d-flex flex-column justify-content-center">
                    <div class="d-flex align-items-center mb-2">
                        <span class="text-muted text-uppercase small fw-bold tracking-wide">Tình trạng: ${product.condition}</span>
                    </div>
                    <h2 class="editorial-heading display-6 mb-3">${product.name}</h2>
                    <p class="fs-4 fw-bold mb-4" style="color: var(--rw-orange);">${product.sp} Style Points</p>
                    
                    <p class="text-muted mb-4 lh-lg">${mockupDescription}</p>

                    <div class="border-top pt-4 mt-auto">
                        <div class="d-grid gap-2 d-md-flex justify-content-md-start">
                            <button class="btn btn-primary-custom btn-lg px-5" onclick="handleExchange(${product.sp})">Đổi Đồ Ngay</button>
                            <button class="btn btn-outline-dark btn-lg px-4"><i class="bi bi-heart"></i> Yêu thích</button>
                        </div>
                        <p class="mt-3 mb-0 small text-muted"><i class="bi bi-info-circle me-1"></i>SP sẽ được trừ trực tiếp từ Ví của bạn khi đổi thành công.</p>
                    </div>
                </div>
            </div>
        `;
    }
});

function handleExchange(spRequired) {
    if(!Auth.isLoggedIn()) {
        alert("Bạn cần đăng nhập để đổi đồ.");
        window.location.href = "login.html";
        return;
    }
    
    // In a real app, this would check balance and trigger checkout process
    if(confirm('Xác nhận đổi món đồ này? Bạn sẽ bị trừ ' + spRequired + ' SP.')) {
        alert("Chúc mừng! Đổi đồ thành công. Mời bạn đến Trạm Re-Wear VHU để nhận đồ nhé.");
    }
}
