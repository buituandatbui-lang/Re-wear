/**
 * Authentication and User Session Management
 */

const Auth = {
    init: function() {
        this.updateAuthUI();
    },

    // Check if user is logged in
    isLoggedIn: function() {
        return localStorage.getItem('reWearUser') !== null;
    },

    // Get current user info
    getUser: function() {
        return JSON.parse(localStorage.getItem('reWearUser'));
    },

    // Handle Login
    login: function(email, password) {
        // Mock authentication - in a real app this would call an API
        const users = JSON.parse(localStorage.getItem('reWearUsersList')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('reWearUser', JSON.stringify({ name: user.name, email: user.email }));
            return { success: true };
        }
        return { success: false, message: 'Email hoặc mật khẩu không chính xác' };
    },

    // Handle Signup
    signup: function(name, email, password) {
        let users = JSON.parse(localStorage.getItem('reWearUsersList')) || [];
        
        // Mock check existing email
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email đã được sử dụng' };
        }

        users.push({ name, email, password });
        localStorage.setItem('reWearUsersList', JSON.stringify(users));
        
        // Auto login after signup
        localStorage.setItem('reWearUser', JSON.stringify({ name, email }));
        return { success: true };
    },

    // Handle Logout
    logout: function() {
        localStorage.removeItem('reWearUser');
        window.location.href = 'index.html';
    },

    // Update UI based on auth state (Navbar)
    updateAuthUI: function() {
        const authContainer = document.getElementById('auth-nav-items');
        if (!authContainer) return;

        if (this.isLoggedIn()) {
            const user = this.getUser();
            authContainer.innerHTML = `
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle fw-bold" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <i class="bi bi-person-circle me-1"></i> ${user.name}
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                        <li><a class="dropdown-item" href="wallet.html"><i class="bi bi-wallet2 me-2"></i>Ví SP của tôi</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item text-danger" href="#" onclick="Auth.logout()"><i class="bi bi-box-arrow-right me-2"></i>Đăng xuất</a></li>
                    </ul>
                </li>
            `;
        } else {
            authContainer.innerHTML = `
                <li class="nav-item">
                    <a class="nav-link" href="login.html">Đăng nhập</a>
                </li>
                <li class="nav-item">
                    <a class="btn btn-outline-dark btn-sm ms-2" href="signup.html">Đăng ký</a>
                </li>
            `;
        }
    }
};

// Initialize when DOM sets
document.addEventListener("DOMContentLoaded", function() {
    Auth.init();
});
