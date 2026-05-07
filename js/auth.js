// ==========================================
// AUTH.JS - Sistem Autentikasi NetWords
// ==========================================

class AuthSystem {

    constructor() {

        this.currentUser = null;

        this.users =
            JSON.parse(
                localStorage.getItem('networds_users')
            ) || [];

        this.init();
    }

    // ==========================================
    // INIT
    // ==========================================

    init() {

        const savedUser =
            localStorage.getItem(
                'networds_current_user'
            );

        if(savedUser){

            try {

                this.currentUser =
                    JSON.parse(savedUser);

                this.updateUIForLoggedInUser();

            } catch(error){

                console.error(error);

                localStorage.removeItem(
                    'networds_current_user'
                );
            }

        } else {

            this.updateUIForGuest();
        }

        this.initializeAuthEvents();
    }

    // ==========================================
    // PAGE DETECTOR
    // ==========================================

    initializeAuthEvents() {

        const currentPage =
            window.location.pathname
            .split('/')
            .pop() || 'index.html';

        switch(currentPage){

            case 'login.html':
                this.initializeLoginPage();
                break;

            case 'register.html':
                this.initializeRegisterPage();
                break;

            case 'profile.html':
                this.initializeProfilePage();
                break;

            default:
                this.initializeMainPages();
        }
    }

    // ==========================================
    // LOGIN PAGE
    // ==========================================

    initializeLoginPage() {

        const loginForm =
            document.getElementById('loginForm');

        if(loginForm){

            loginForm.addEventListener(
                'submit',
                (e) => {

                    e.preventDefault();

                    this.handleLogin();
                }
            );
        }

        if(this.currentUser){

            window.location.href = 'index.html';
        }
    }

    // ==========================================
    // REGISTER PAGE
    // ==========================================

    initializeRegisterPage() {

        const registerForm =
            document.getElementById('registerForm');

        if(registerForm){

            registerForm.addEventListener(
                'submit',
                (e) => {

                    e.preventDefault();

                    this.handleRegister();
                }
            );
        }

        if(this.currentUser){

            window.location.href = 'index.html';
        }
    }

    // ==========================================
    // PROFILE PAGE
    // ==========================================

    initializeProfilePage() {

        if(!this.currentUser){

            window.location.href = 'login.html';

            return;
        }

        this.loadProfileData();

        // Buttons

        document
            .getElementById('logoutBtn')
            ?.addEventListener(
                'click',
                () => this.handleLogout()
            );

        document
            .getElementById('editProfileBtn')
            ?.addEventListener(
                'click',
                () => this.showEditProfileModal()
            );

        document
            .getElementById('changePasswordBtn')
            ?.addEventListener(
                'click',
                () => this.showChangePasswordModal()
            );

        document
            .getElementById('deleteAccountBtn')
            ?.addEventListener(
                'click',
                () => this.handleDeleteAccount()
            );

        // Forms

        document
            .getElementById('editProfileForm')
            ?.addEventListener(
                'submit',
                (e) => {

                    e.preventDefault();

                    this.handleEditProfile();
                }
            );

        document
            .getElementById('changePasswordForm')
            ?.addEventListener(
                'submit',
                (e) => {

                    e.preventDefault();

                    this.handleChangePassword();
                }
            );

        // Cancel Buttons

        document
            .getElementById('cancelEditBtn')
            ?.addEventListener(
                'click',
                () => this.hideEditProfileModal()
            );

        document
            .getElementById('cancelPasswordBtn')
            ?.addEventListener(
                'click',
                () => this.hideChangePasswordModal()
            );
    }

    // ==========================================
    // MAIN PAGE
    // ==========================================

    initializeMainPages() {

        if(this.currentUser){

            this.addUserNavigation();
        }
    }

    // ==========================================
    // LOGIN
    // ==========================================

    handleLogin() {

        const email =
            document.getElementById('loginEmail')?.value;

        const password =
            document.getElementById('loginPassword')?.value;

        if(!email || !password){

            this.showMessage(
                'Isi semua field',
                'error'
            );

            return;
        }

        const user =
            this.users.find(
                u => u.email === email
            );

        if(!user){

            this.showMessage(
                'Email tidak ditemukan',
                'error'
            );

            return;
        }

        if(user.password !== password){

            this.showMessage(
                'Password salah',
                'error'
            );

            return;
        }

        this.currentUser = {

            id: user.id,
            name: user.name,
            email: user.email,
            joinDate: user.joinDate
        };

        localStorage.setItem(
            'networds_current_user',
            JSON.stringify(this.currentUser)
        );

        this.showMessage(
            'Login berhasil',
            'success'
        );

        setTimeout(() => {

            window.location.href =
                'index.html';

        }, 1000);
    }

    // ==========================================
    // REGISTER
    // ==========================================

    handleRegister() {

        const name =
            document.getElementById('registerName')?.value;

        const email =
            document.getElementById('registerEmail')?.value;

        const password =
            document.getElementById('registerPassword')?.value;

        const confirmPassword =
            document.getElementById(
                'registerConfirmPassword'
            )?.value;

        if(
            !name ||
            !email ||
            !password ||
            !confirmPassword
        ){

            this.showMessage(
                'Isi semua field',
                'error'
            );

            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)){

            this.showMessage(
                'Format email tidak valid',
                'error'
            );

            return;
        }

        if(password.length < 6){

            this.showMessage(
                'Password minimal 6 karakter',
                'error'
            );

            return;
        }

        if(password !== confirmPassword){

            this.showMessage(
                'Password tidak cocok',
                'error'
            );

            return;
        }

        const existingUser =
            this.users.find(
                u => u.email === email
            );

        if(existingUser){

            this.showMessage(
                'Email sudah digunakan',
                'error'
            );

            return;
        }

        const newUser = {

            id: Date.now().toString(),

            name: name,

            email: email,

            password: password,

            joinDate: new Date().toISOString(),

            bookmarks: [],

            quizHistory: []
        };

        this.users.push(newUser);

        localStorage.setItem(
            'networds_users',
            JSON.stringify(this.users)
        );

        this.showMessage(
            'Registrasi berhasil',
            'success'
        );

        setTimeout(() => {

            window.location.href =
                'login.html';

        }, 1000);
    }

    // ==========================================
    // LOGOUT
    // ==========================================

    handleLogout() {

        const confirmLogout =
            confirm(
                'Yakin ingin logout?'
            );

        if(!confirmLogout) return;

        localStorage.removeItem(
            'networds_current_user'
        );

        this.currentUser = null;

        window.location.href =
            'login.html';
    }

    // ==========================================
    // PROFILE DATA
    // ==========================================

    loadProfileData() {

        document.getElementById(
            'profileName'
        ).innerText =
            this.currentUser.name;

        document.getElementById(
            'profileEmail'
        ).innerText =
            this.currentUser.email;
    }

    // ==========================================
    // EDIT PROFILE
    // ==========================================

    handleEditProfile() {

        const name =
            document.getElementById(
                'editName'
            )?.value;

        const email =
            document.getElementById(
                'editEmail'
            )?.value;

        if(!name || !email){

            alert('Isi semua field');

            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)){

            alert('Format email salah');

            return;
        }

        const emailExists =
            this.users.some(
                u =>
                    u.email === email &&
                    u.id !== this.currentUser.id
            );

        if(emailExists){

            alert(
                'Email sudah digunakan'
            );

            return;
        }

        const userIndex =
            this.users.findIndex(
                u =>
                    u.id === this.currentUser.id
            );

        this.users[userIndex].name =
            name;

        this.users[userIndex].email =
            email;

        localStorage.setItem(
            'networds_users',
            JSON.stringify(this.users)
        );

        this.currentUser.name = name;

        this.currentUser.email = email;

        localStorage.setItem(
            'networds_current_user',
            JSON.stringify(this.currentUser)
        );

        this.loadProfileData();

        this.hideEditProfileModal();

        alert('Profil berhasil diperbarui');
    }

    // ==========================================
    // CHANGE PASSWORD
    // ==========================================

    handleChangePassword() {

        const oldPassword =
            document.getElementById(
                'oldPassword'
            )?.value;

        const newPassword =
            document.getElementById(
                'newPassword'
            )?.value;

        const confirmPassword =
            document.getElementById(
                'confirmPassword'
            )?.value;

        const userIndex =
            this.users.findIndex(
                u =>
                    u.id === this.currentUser.id
            );

        if(
            this.users[userIndex].password
            !== oldPassword
        ){

            alert('Password lama salah');

            return;
        }

        if(newPassword.length < 6){

            alert(
                'Password minimal 6 karakter'
            );

            return;
        }

        if(newPassword !== confirmPassword){

            alert(
                'Konfirmasi password salah'
            );

            return;
        }

        this.users[userIndex].password =
            newPassword;

        localStorage.setItem(
            'networds_users',
            JSON.stringify(this.users)
        );

        alert(
            'Password berhasil diubah'
        );

        this.hideChangePasswordModal();
    }

    // ==========================================
    // DELETE ACCOUNT
    // ==========================================

    handleDeleteAccount() {

        const confirmDelete =
            confirm(
                'Yakin ingin menghapus akun?'
            );

        if(!confirmDelete) return;

        this.users =
            this.users.filter(
                u =>
                    u.id !== this.currentUser.id
            );

        localStorage.setItem(
            'networds_users',
            JSON.stringify(this.users)
        );

        localStorage.removeItem(
            'networds_current_user'
        );

        alert(
            'Akun berhasil dihapus'
        );

        window.location.href =
            'register.html';
    }

    // ==========================================
    // MODAL
    // ==========================================

    showEditProfileModal() {

        document.getElementById(
            'editProfileModal'
        ).style.display = 'flex';
    }

    hideEditProfileModal() {

        document.getElementById(
            'editProfileModal'
        ).style.display = 'none';
    }

    showChangePasswordModal() {

        document.getElementById(
            'changePasswordModal'
        ).style.display = 'flex';
    }

    hideChangePasswordModal() {

        document.getElementById(
            'changePasswordModal'
        ).style.display = 'none';
    }

    // ==========================================
    // NAVIGATION
    // ==========================================

    addUserNavigation() {

        const navbar =
            document.querySelector(
                '.navbar'
            );

        if(!navbar) return;

        navbar.innerHTML += `
            <a href="profile.html">
                👤 ${this.currentUser.name}
            </a>

            <button id="logoutQuick">
                Logout
            </button>
        `;

        document
            .getElementById(
                'logoutQuick'
            )
            ?.addEventListener(
                'click',
                () => this.handleLogout()
            );
    }

    // ==========================================
    // UI UPDATE
    // ==========================================

    updateUIForLoggedInUser() {

        console.log(
            'Login sebagai:',
            this.currentUser?.name
        );
    }

    updateUIForGuest() {

        console.log('Guest mode');
    }

    // ==========================================
    // MESSAGE
    // ==========================================

    showMessage(message, type) {

        const existing =
            document.querySelector(
                '.message-box'
            );

        if(existing){

            existing.remove();
        }

        const div =
            document.createElement('div');

        div.className =
            `message-box ${type}`;

        div.innerText = message;

        document.body.appendChild(div);

        setTimeout(() => {

            div.remove();

        }, 3000);
    }
}

// ==========================================
// INIT APP
// ==========================================

document.addEventListener(
    'DOMContentLoaded',
    () => {

        new AuthSystem();
    }
);