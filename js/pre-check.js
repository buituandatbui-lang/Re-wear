document.addEventListener("DOMContentLoaded", function() {
    const gradeSelect = document.getElementById('clothesGrade');
    const spPreview = document.getElementById('spPreview');
    const form = document.getElementById('preCheckForm');

    // Handle Change event for Dropdown
    gradeSelect.addEventListener('change', function() {
        const grade = this.value;
        let expectedSP = 0;

        if (grade === 'A') {
            expectedSP = 30;
        } else if (grade === 'B') {
            expectedSP = 15;
        } else if (grade === 'C') {
            expectedSP = 5;
        }

        if (expectedSP > 0) {
            // Hiển thị Preview text
            spPreview.textContent = `Dự kiến bạn sẽ nhận được: ${expectedSP} Style Points (SP)`;
            spPreview.classList.remove('d-none');
            // Hiển thị Alertbox ngay lập tức
            alert(`Tip: Với sản phẩm Hạng ${grade}, bạn dự kiến sẽ nhận được ${expectedSP} SP sau khi quy đổi thành công tại trạm!`);
        } else {
            spPreview.classList.add('d-none');
        }
    });

    // Handle Form Submit
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Gửi yêu cầu thành công! Vui lòng mang đồ đến trạm Offline của Re-Wear để được kiểm định chính thức.');
        form.reset();
        spPreview.classList.add('d-none');
    });
});
