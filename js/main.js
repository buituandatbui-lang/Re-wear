document.addEventListener("DOMContentLoaded", function() {
    // Active link highlighting
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const menuItems = document.querySelectorAll('.navbar-custom .nav-link');
    
    menuItems.forEach(item => {
        const itemPath = item.getAttribute('href');
        if (itemPath === currentLocation) {
            item.classList.add('active');
        }
    });
});
