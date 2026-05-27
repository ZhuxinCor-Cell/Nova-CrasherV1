// ========== WHATSAPP SENDER REAL ==========

let activeSenderNumber = null;
let generatedCode = null;

function generateWhatsAppCode(number) {
    let timestamp = Date.now();
    let randomHash = Math.random().toString(36).substring(2, 10).toUpperCase();
    let code = `WA-${number.slice(-6)}-${randomHash}-${timestamp.toString().slice(-4)}`;
    return code;
}

function getWhatsAppLink(number, message = "") {
    let cleanNumber = number.replace(/[^0-9]/g, '');
    if (!cleanNumber.startsWith('62')) {
        cleanNumber = '62' + cleanNumber;
    }
    let encodedMsg = encodeURIComponent(message || "Halo, saya terhubung melalui NOVA CRASHER+ V1");
    return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
}

window.activateSender = function(number) {
    if(!number || number.length < 10) {
        showNotif("Nomor tidak valid", true);
        return false;
    }
    
    let cleanNumber = number.replace(/[^0-9]/g, '');
    if(!cleanNumber.startsWith('62')) {
        showNotif("Nomor harus diawali 62", true);
        return false;
    }
    
    activeSenderNumber = cleanNumber;
    generatedCode = generateWhatsAppCode(cleanNumber);
    
    updateWhatsAppDashboard();
    updateDashboardUI();
    
    showNotif("Sender aktif untuk " + cleanNumber);
    
    let waLink = getWhatsAppLink(cleanNumber, "Aktifasi sender NOVA CRASHER+ V1 berhasil!");
    console.log("WhatsApp Link:", waLink);
    
    return true;
};

window.deactivateSender = function() {
    activeSenderNumber = null;
    generatedCode = null;
    updateWhatsAppDashboard();
    updateDashboardUI();
    showNotif("Sender dinonaktifkan");
};

window.getActiveSender = function() {
    return activeSenderNumber;
};

window.getGeneratedCode = function() {
    return generatedCode;
};

window.sendWhatsAppMessage = function(targetNumber, message) {
    if(!activeSenderNumber) {
        showNotif("Aktifkan sender terlebih dahulu", true);
        return false;
    }
    
    if(!targetNumber) {
        showNotif("Nomor target tidak boleh kosong", true);
        return false;
    }
    
    let cleanTarget = targetNumber.replace(/[^0-9]/g, '');
    if(!cleanTarget.startsWith('62')) {
        cleanTarget = '62' + cleanTarget;
    }
    
    let defaultMsg = message || `Pesan dari NOVA CRASHER+ V1\nSender: ${activeSenderNumber}\nCode: ${generatedCode}`;
    let waLink = `https://wa.me/${cleanTarget}?text=${encodeURIComponent(defaultMsg)}`;
    
    window.open(waLink, '_blank');
    showNotif("Membuka WhatsApp untuk nomor " + cleanTarget);
    return true;
};

window.executeBugViaWhatsApp = function(bugName, targetNumber) {
    if(!activeSenderNumber) {
        showNotif("Aktifkan sender terlebih dahulu!", true);
        return false;
    }
    
    if(!targetNumber) {
        showNotif("Nomor target belum diisi!", true);
        return false;
    }
    
    let message = `[BUG EXECUTION - NOVA CRASHER+]\n\nBug: ${bugName}\nSender: ${activeSenderNumber}\nCode: ${generatedCode}\nTarget: ${targetNumber}\nTime: ${new Date().toLocaleString()}\n\nPowered by LXFERTANONYMOUS`;
    
    let cleanTarget = targetNumber.replace(/[^0-9]/g, '');
    if(!cleanTarget.startsWith('62')) {
        cleanTarget = '62' + cleanTarget;
    }
    
    let waLink = `https://wa.me/${cleanTarget}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');
    
    showNotif(`Bug ${bugName} dikirim ke ${targetNumber}`);
    return true;
};

function updateWhatsAppDashboard() {
    let container = document.getElementById("whatsappDashboard");
    if(!container) return;
    
    if(activeSenderNumber && generatedCode) {
        let waLink = getWhatsAppLink(activeSenderNumber);
        container.innerHTML = `
            <div class="whatsapp-code-card">
                <div class="whatsapp-code-header">
                    <span class="whatsapp-number">📱 ${activeSenderNumber}</span>
                    <span class="whatsapp-badge">ACTIVE</span>
                </div>
                <div class="whatsapp-code">
                    <strong>KODE SENDER:</strong><br>
                    ${generatedCode}
                </div>
                <button class="copy-btn" onclick="copyToClipboard('${generatedCode}')">📋 COPY CODE</button>
                <div class="whatsapp-status">
                    <div class="status-dot"></div>
                    <span style="font-size: 10px;">WhatsApp Sender Terhubung</span>
                </div>
                <button class="whatsapp-link-btn" onclick="window.open('${waLink}', '_blank')">
                    🔗 BUKA WHATSAPP SENDER
                </button>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="whatsapp-code-card">
                <div class="whatsapp-code-header">
                    <span class="whatsapp-number">⚡BELUM AKTIF</span>
                    <span class="whatsapp-badge" style="background:#ff444420; color:#ff8888;">INACTIVE</span>
                </div>
                <div class="whatsapp-code" style="color:#6c8db0;">
                    Kode sender akan muncul setelah aktivasi
                </div>
                <div class="whatsapp-status">
                    <div class="status-dot inactive"></div>
                    <span style="font-size: 10px;">Belum ada sender terhubung</span>
                </div>
            </div>
        `;
    }
}

window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotif("Kode berhasil disalin!");
    }).catch(() => {
        showNotif("Gagal menyalin kode", true);
    });
};