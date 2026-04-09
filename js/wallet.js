document.addEventListener("DOMContentLoaded", function() {
    const txList = document.getElementById('txList');
    
    // Mock Transaction Data
    const transactions = [
        { date: "02/04/2026", desc: "Ký gửi: Áo Blazer Vintage (Hạng A)", amount: "+30" },
        { date: "28/03/2026", desc: "Đổi đồ: Váy linen xoè Be (Hạng A)", amount: "-30" },
        { date: "20/03/2026", desc: "Ký gửi: Hoodie siêu cấp (Hạng B)", amount: "+15" },
        { date: "15/03/2026", desc: "Tham gia thử thách Tái chế trên TikTok", amount: "+5" },
        { date: "10/03/2026", desc: "Ký gửi: Túi Tote Y2K (Hạng A)", amount: "+30" },
        { date: "05/03/2026", desc: "Đổi đồ: Quần Tây Cổ Điển (Hạng B)", amount: "-15" }
    ];

    // Render Table
    transactions.forEach(tx => {
        const isPositive = tx.amount.startsWith('+');
        const colorClass = isPositive ? 'text-success' : 'text-danger';
        
        const row = `
            <tr>
                <td class="text-muted small">${tx.date}</td>
                <td class="fw-medium">${tx.desc}</td>
                <td class="text-end fw-bold ${colorClass}">${tx.amount} SP</td>
            </tr>
        `;
        txList.insertAdjacentHTML('beforeend', row);
    });
});
