// ========== DASHBOARD CORE ==========

let currentUser = null;
let activeUsers = 0;
let targetNumber = "";

// 18 FITUR BUG
const bugList = [
    "Delay", "DelayHard", "BlankHard", "ForceClose", "Crasher",
    "BlankChat", "BlankClickUI", "BlankDocument", "BlankFrezee", "BlankSistemUI",
    "CrashLovaVideo", "DelayBlankInis", "FcimageV1", "FcDelayV1", "FcNoClickOrClick",
    "ImageDelay", "StukingUi", "DelayBuldozer"
];

function showNotif(msg, isError) {
    let notif = document.getElementById('notification');
    notif.style.display = 'block';
    notif.style.borderLeftColor = isError ? '#ff4444' : 'cyan';
    notif.innerText = msg;
    setTimeout(() => {
        notif.style.display = 'none';
    }, 2000);
}

function hideLoading() {
    let loading = document.getElementById('loadingOverlay');
    if(loading) {
        loading.style.opacity = '0';
        setTimeout(() => {
            loading.style.display = 'none';
        }, 500);
    }
}

// Database User
let usersDB = [
    { username: "XPLOITCYBERSINGAPORE", password: "admin123", role: "OWNER", joinedDate: "5/26/2026" }
];

function saveSession() {
    if(currentUser) {
        localStorage.setItem('novaSession', JSON.stringify({
            username: currentUser.username,
            role: currentUser.role,
            joinedDate: currentUser.joinedDate
        }));
    }
}

function loadSession() {
    let saved = localStorage.getItem('novaSession');
    if(saved) {
        let session = JSON.parse(saved);
        currentUser = session;
        return true;
    }
    return false;
}

function register(username, password) {
    if(usersDB.find(u => u.username === username)) {
        showNotif("Username sudah terdaftar", true);
        return false;
    }
    let newUser = {
        username: username,
        password: password,
        role: "All ROLE",
        joinedDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' })
    };
    usersDB.push(newUser);
    showNotif("Registrasi berhasil, silakan login");
    return true;
}

function login(username, password) {
    let user = usersDB.find(u => u.username === username && u.password === password);
    if(user) {
        currentUser = {
            username: user.username,
            role: user.role,
            joinedDate: user.joinedDate
        };
        saveSession();
        updateDashboardUI();
        loadPage("home");
        showNotif("Selamat datang, " + username);
        return true;
    }
    showNotif("Username atau password salah", true);
    return false;
} 

function logout() {
    currentUser = null;
    localStorage.removeItem('novaSession');
    deactivateSender();
    updateDashboardUI();
    loadPage("home");
    showNotif("Anda telah logout");
}

function updateDashboardUI() {
    let roleSpan = document.getElementById("userRole");
    if(roleSpan) {
        roleSpan.innerText = currentUser ? currentUser.role : "GUEST";
    }
    let usersSpan = document.getElementById("activeUsersCount");
    if(usersSpan) usersSpan.innerText = activeUsers;
    let senderSpan = document.getElementById("activeSenderStatus");
    if(senderSpan) senderSpan.innerText = activeSenderNumber ? "1" : "0";
    
    // Update WhatsApp Dashboard
    if(typeof updateWhatsAppDashboard === 'function') {
        updateWhatsAppDashboard();
    }
}

function executeBug(bugName) {
    if(!currentUser) {
        showNotif("Silakan login terlebih dahulu", true);
        return;
    }
    if(!targetNumber) {
        showNotif("Isi Number Target dulu", true);
        return;
    }
    if(!activeSenderNumber) {
        showNotif("Link WhatsApp sender dulu di menu Home", true);
        return;
    }
    
    // Kirim bug via WhatsApp real
    if(typeof executeBugViaWhatsApp === 'function') {
        executeBugViaWhatsApp(bugName, targetNumber);
    }
    
    let outputDiv = document.getElementById("bugOutput");
    if(outputDiv) {
        outputDiv.innerHTML = "[" + new Date().toLocaleTimeString() + "] " + bugName + " -> " + targetNumber;
    }
}

function updateDateTimeWIB() {
    let now = new Date();
    let hours = now.getHours().toString().padStart(2,'0');
    let minutes = now.getMinutes().toString().padStart(2,'0');
    let seconds = now.getSeconds().toString().padStart(2,'0');
    let days = ['MINGGU', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'];
    let day = days[now.getDay()];
    let date = now.getDate();
    let month = now.getMonth() + 1;
    let year = now.getFullYear();
    
    let dateTimeStr = hours + "." + minutes + "." + seconds + " WIB " + day + ", " + date.toString().padStart(2,'0') + "/" + month.toString().padStart(2,'0') + "/" + year + " | COMMAND CENTER";
    let dateTimeSpan = document.getElementById("dateTimeDisplay");
    if(dateTimeSpan) dateTimeSpan.innerHTML = dateTimeStr;
}

let startTime = Date.now();
function updateTimer() {
    let elapsed = Math.floor((Date.now() - startTime) / 1000);
    let hours = Math.floor(elapsed / 3600);
    let minutes = Math.floor((elapsed % 3600) / 60);
    let seconds = elapsed % 60;
    let timerSpan = document.getElementById("appTimer");
    if(timerSpan) {
        timerSpan.innerText = hours.toString().padStart(2,'0') + ":" + minutes.toString().padStart(2,'0') + ":" + seconds.toString().padStart(2,'0');
    }
    updateDateTimeWIB();
}
setInterval(updateTimer, 1000);
updateTimer();

function loadPage(page) {
    const container = document.getElementById("mainContent");
    
    if(page === "home") {
        if(!currentUser) {
            container.innerHTML = `
                <div class="welcome-header">
                    <h1>JESTER BETA</h1>
                    <div class="timestamp" id="dateTimeDisplay"></div>
                </div>
                
                <div class="auth-card">
                    <div class="auth-tabs">
                        <div class="auth-tab active" data-tab="login">LOGIN</div>
                        <div class="auth-tab" data-tab="register">REGISTER</div>
                    </div>
                    
                    <div id="loginForm" class="auth-form active">
                        <input type="text" id="loginUsername" placeholder="Username">
                        <input type="password" id="loginPassword" placeholder="Password">
                        <button id="doLoginBtn">LOGIN</button>
                    </div>
                    
                    <div id="loginForm" class="auth-form active">
                        <input type="text" id="loginUsername" placeholder="Username">
                        <input type="password" id="loginPassword" placeholder="Password">
                        <button id="doLoginBtn">LOGIN</button>
                    </div>
                    
                    <div id="registerForm" class="auth-form">
                        <input type="text" id="regUsername" placeholder="Username">
                        <input type="password" id="regPassword" placeholder="Password">
                        <input type="password" id="regConfirmPassword" placeholder="Konfirmasi Password">
                        <button id="doRegisterBtn">REGISTER</button>
                    </div>
                </div>
            `;
            
            document.querySelectorAll(".auth-tab").forEach(tab => {
                tab.onclick = () => {
                    document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
                    tab.classList.add("active");
                    let target = tab.getAttribute("data-tab");
                    document.getElementById("loginForm").classList.toggle("active", target === "login");
                    document.getElementById("registerForm").classList.toggle("active", target === "register");
                };
            });
            
            document.getElementById("doLoginBtn")?.addEventListener("click", () => {
                let user = document.getElementById("loginUsername").value;
                let pass = document.getElementById("loginPassword").value;
                if(user && pass) login(user, pass);
            });
            
            document.getElementById("doRegisterBtn")?.addEventListener("click", () => {
                let user = document.getElementById("regUsername").value;
                let pass = document.getElementById("regPassword").value;
                let confirm = document.getElementById("regConfirmPassword").value;
                if(pass !== confirm) {
                    showNotif("Password tidak cocok", true);
                    return;
                }
                if(user && pass) register(user, pass);
            });
            
        } else {
            container.innerHTML = `
                <div class="welcome-header">
                    <h1>JESTER BETA</h1>
                    <div class="timestamp" id="dateTimeDisplay"></div>
                </div>
                
                <div class="user-card">
                    <div class="user-avatar">★★</div>
                    <div class="user-name">${currentUser.username}</div>
                    <div class="user-role">${currentUser.role}</div>
                    <div class="status-badge">ACCOUNT STATUS SECURED & ACTIVE</div>
                    <div class="joined-date">JOINED SINCE<br>${currentUser.joinedDate}</div>
                    <button class="exit-btn" id="logoutBtn">EXIT LOGIN</button>
                </div>
                
                <div class="stats-row">
                    <div class="stat-card">
                        <div class="stat-number">${activeUsers}</div>
                        <div class="stat-label">TOTAL USER</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" id="statSender">${activeSenderNumber ? "1" : "0"}</div>
                        <div class="stat-label">TOTAL SENDER</div>
                    </div>
                </div>
                
                <div class="whatsapp-dashboard">
                    <h3>🔗 WHATSAPP SENDER DASHBOARD</h3>
                    <div id="whatsappDashboard"></div>
                    <div style="display: flex; gap: 10px; margin-top: 10px;">
                        <input type="tel" id="waNumberInput" placeholder="628xxxxxxxx">
                        <button id="linkSenderBtn" style="background:#25D366; color:black;">ACTIVATE</button>
                        <button id="deactivateSenderBtn" style="background:#ff444420; border-color:#ff4444;">DEACTIVATE</button>
                    </div>
                </div>
                
                <div class="telegram-dashboard">
                    <h3>◈ PREMIUM ACCESS ◈</h3>
                    <div class="telegram-id"> @lxfert_md</div>
                    <p style="font-size: 10px; margin-top: 8px;">Hubungi untuk pembelian akses penuh</p>
                </div>
            `;
            
            document.getElementById("logoutBtn")?.addEventListener("click", () => logout());
            document.getElementById("linkSenderBtn")?.addEventListener("click", () => {
                let num = document.getElementById("waNumberInput").value.trim();
                if(num) activateSender(num);
            });
            document.getElementById("deactivateSenderBtn")?.addEventListener("click", () => deactivateSender());
            
            updateWhatsAppDashboard();
            
            let statSender = document.getElementById("statSender");
            if(statSender) statSender.innerText = activeSenderNumber ? "1" : "0";
        }
    }
    
    else if(page === "bug") {
        if(!currentUser) {
            container.innerHTML = `<div style="text-align:center; padding:50px"><h3>Silakan login terlebih dahulu di menu Home</h3></div>`;
            return;
        }
        
        let bugItemsHtml = '';
        bugList.forEach(bug => {
            bugItemsHtml += `<div class="bug-item" data-bug="${bug}">${bug}</div>`;
        });
        
        container.innerHTML = `
            <h2>WHATSAPP BUG CRASHER</h2>
            
            <div class="target-input">
                <h3>NUMBER TARGET</h3>
                <input type="tel" id="targetNumberInput" placeholder="628xxxxxxxx" value="${targetNumber}">
                <button id="setTargetBtn">SET TARGET</button>
            </div>
            
            <div class="total-fitur">
                TOTAL FITUR: <span>${bugList.length}</span>
            </div>
            
            <div class="bug-dropdown">
                <div class="bug-dropdown-header" id="bugDropdownHeader">
                    <span>⌬ LIST BUG CRASHER</span>
                    <span class="arrow">▼</span>
                </div>
                <div class="bug-dropdown-content" id="bugDropdownContent">
                    <div class="bug-grid">
                        ${bugItemsHtml}
                    </div>
                </div>
            </div>
            
            <div id="bugOutput" style="margin-top:15px;background:#000000aa;padding:12px;border-radius:22px; font-size:11px"></div>
            
            <div class="project-footer">
                <div class="project-name">BY LXFERTANONYMOUS</div>
                <div class="project-copyright">® Linux MacRoBook</div>
            </div>
        `;
        
        document.getElementById("setTargetBtn")?.addEventListener("click", () => {
            targetNumber = document.getElementById("targetNumberInput").value;
            showNotif("Target set ke " + targetNumber);
        });
        
        const dropdownHeader = document.getElementById("bugDropdownHeader");
        const dropdownContent = document.getElementById("bugDropdownContent");
        
        dropdownHeader?.addEventListener("click", () => {
            dropdownHeader.classList.toggle("open");
            dropdownContent.classList.toggle("open");
        });
        
        document.querySelectorAll(".bug-item").forEach(item => {
            item.onclick = () => executeBug(item.getAttribute("data-bug"));
        });
    }
    
    else if(page === "premium") {
        if(!currentUser) {
            container.innerHTML = `<div style="text-align:center; padding:50px"><h3>Silakan login terlebih dahulu di menu Home</h3></div>`;
            return;
        }
        
        container.innerHTML = `
            <h2>PREMIUM MENU</h2>
            
            <div class="telegram-dashboard">
                <h3>◈ GET FULL ACCESS ◈</h3>
                <div class="telegram-id"> @lxfert_md</div>
                <p style="font-size: 11px; margin-top: 10px;">Contact Telegram untuk pembelian akses penuh ke semua fitur bug</p>
                <p style="font-size: 10px; margin-top: 5px; color: cyan;">Partnership - Full Access | Member V1 - Setengah Access</p>
            </div>
            
            <div class="card-glow">
                <h3>PREMIUM FEATURES</h3>
                <div class="bug-grid">
                    <div class="bug-item" style="opacity:0.7">SPAM OTP WA</div>
                    <div class="bug-item" style="opacity:0.7">BLANK UI PREMIUM</div>
                    <div class="bug-item" style="opacity:0.7">CRASHER PRO+</div>
                    <div class="bug-item" style="opacity:0.7">DOXXING LXFERTENZ</div>
                    <div class="bug-item" style="opacity:0.7">DELAY HARD PREMIUM</div>
                </div>
            </div>
            
            <div class="project-footer">
                <div class="project-name">BY LXFERTANONYMOUS</div>
                <div class="project-copyright">® Linux MacRoBook</div>
            </div>
        `;
    }
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        loadSession();
        updateDashboardUI();
        loadPage("home");
        hideLoading();
    }, 800);
    
    document.querySelectorAll(".menu-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            let page = btn.getAttribute("data-page");
            loadPage(page);
        });
    });
});