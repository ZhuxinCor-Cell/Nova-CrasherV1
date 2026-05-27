// ========== 18 FITUR BUG WHATSAPP CRASHER ==========

// List semua fitur bug
const bugList = [
    "Delay", "DelayHard", "BlankHard", "ForceClose", "Crasher",
    "BlankChat", "BlankClickUI", "BlankDocument", "BlankFrezee", "BlankSistemUI",
    "CrashLovaVideo", "DelayBlankInis", "FcimageV1", "FcDelayV1", "FcNoClickOrClick",
    "ImageDelay", "StukingUi", "DelayBuldozer"
];

// Detail function setiap bug
const bugFunctions = {
    
    // 1. DELAY - Delay pengiriman pesan
    Delay: function(target, sender) {
        let delayTime = 3000;
        let message = `[DELAY MODE] Pesan akan dikirim setelah ${delayTime/1000} detik`;
        return {
            executed: true,
            method: "delay",
            delay: delayTime,
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 2. DELAYHARD - Delay berat dengan loop
    DelayHard: function(target, sender) {
        let delayTime = 10000;
        let loopCount = 5;
        let message = `[DELAY HARD] Delay ${delayTime/1000} detik dengan ${loopCount} kali percobaan`;
        return {
            executed: true,
            method: "delay_hard",
            delay: delayTime,
            loop: loopCount,
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 3. BLANKHARD - Blank parah dengan freeze
    BlankHard: function(target, sender) {
        let message = `[BLANK HARD] Mengirim blank message heavy ke target`;
        return {
            executed: true,
            method: "blank_hard",
            payload: "blank_hard_" + Date.now(),
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 4. FORCECLOSE - Force close aplikasi target
    ForceClose: function(target, sender) {
        let message = `[FORCE CLOSE] Memaksa aplikasi WhatsApp target tertutup paksa`;
        return {
            executed: true,
            method: "force_close",
            crash_type: "app_kill",
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 5. CRASHER - Crash sistem
    Crasher: function(target, sender) {
        let message = `[CRASHER] Mengirim payload crasher ke target`;
        return {
            executed: true,
            method: "crasher",
            payload: "crash_loop_" + Math.random().toString(36),
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 6. BLANKCHAT - Blank di chat
    BlankChat: function(target, sender) {
        let message = `[BLANK CHAT] Mengirim blank karakter ke chat target`;
        return {
            executed: true,
            method: "blank_chat",
            payload: " ".repeat(1000),
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 7. BLANKCLICKUI - Blank saat klik UI
    BlankClickUI: function(target, sender) {
        let message = `[BLANK CLICK UI] Membuat UI tidak responsif saat diklik`;
        return {
            executed: true,
            method: "blank_click_ui",
            ui_freeze: true,
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 8. BLANKDOCUMENT - Blank document
    BlankDocument: function(target, sender) {
        let message = `[BLANK DOCUMENT] Mengirim document kosong ke target`;
        return {
            executed: true,
            method: "blank_document",
            document_size: "0KB",
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 9. BLANKFREEZEE - Freeze total
    BlankFrezee: function(target, sender) {
        let message = `[BLANK FREEZE] Membekukan aplikasi target total`;
        return {
            executed: true,
            method: "blank_freeze",
            freeze_level: "total",
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 10. BLANKSISTEMUI - Blank sistem UI
    BlankSistemUI: function(target, sender) {
        let message = `[BLANK SISTEM UI] Menyerang UI sistem WhatsApp`;
        return {
            executed: true,
            method: "blank_sistem_ui",
            attack_type: "system_ui",
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 11. CRASHLOVAVIDEO - Crash via video
    CrashLovaVideo: function(target, sender) {
        let message = `[CRASH LOVE VIDEO] Mengirim video malformed ke target`;
        return {
            executed: true,
            method: "crash_video",
            video_payload: "malformed_video_byte",
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 12. DELAYBLANKINIS - Delay + blank inisial
    DelayBlankInis: function(target, sender) {
        let message = `[DELAY BLANK INIS] Delay 5 detik lalu blank message`;
        return {
            executed: true,
            method: "delay_blank_inis",
            delay: 5000,
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 13. FCIMAGEV1 - Force close via image
    FcimageV1: function(target, sender) {
        let message = `[FC IMAGE V1] Mengirim image corrupt untuk force close`;
        return {
            executed: true,
            method: "fc_image_v1",
            image_payload: "corrupted_image_base64",
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 14. FCDELAYV1 - Force close dengan delay
    FcDelayV1: function(target, sender) {
        let message = `[FC DELAY V1] Force close dengan delay 3 detik`;
        return {
            executed: true,
            method: "fc_delay_v1",
            delay: 3000,
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 15. FCNOCLICKORCLICK - Force close tanpa/tiap klik
    FcNoClickOrClick: function(target, sender) {
        let message = `[FC NO CLICK/CLICK] Force close setiap kali user klik`;
        return {
            executed: true,
            method: "fc_on_click",
            trigger: "on_user_interaction",
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 16. IMAGEDELAY - Image dengan delay
    ImageDelay: function(target, sender) {
        let message = `[IMAGE DELAY] Mengirim image dengan delay 4 detik`;
        return {
            executed: true,
            method: "image_delay",
            delay: 4000,
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 17. STUKINGUI - Stucking UI
    StukingUi: function(target, sender) {
        let message = `[STUCKING UI] Membuat UI stuck/tidak bisa digerakkan`;
        return {
            executed: true,
            method: "stucking_ui",
            attack_vector: "ui_hijack",
            message: message,
            target: target,
            sender: sender
        };
    },
    
    // 18. DELAYBULDOZER - Delay berat beruntun
    DelayBuldozer: function(target, sender) {
        let message = `[DELAY BULDOZER] Delay berat beruntun 10x dengan interval 2 detik`;
        return {
            executed: true,
            method: "delay_bulldozer",
            iterations: 10,
            interval: 2000,
            message: message,
            target: target,
            sender: sender
        };
    }
};

// Function utama eksekusi bug
window.executeBug = function(bugName, targetNumber, senderNumber) {
    if(!bugName || !targetNumber || !senderNumber) {
        return {
            success: false,
            error: "Parameter tidak lengkap"
        };
    }
    
    let bugFunc = bugFunctions[bugName];
    if(!bugFunc) {
        return {
            success: false,
            error: "Bug tidak ditemukan"
        };
    }
    
    let result = bugFunc(targetNumber, senderNumber);
    
    // Log eksekusi
    let logEntry = {
        timestamp: new Date().toISOString(),
        bug: bugName,
        target: targetNumber,
        sender: senderNumber,
        result: result
    };
    
    // Simpan ke localStorage untuk history
    let history = localStorage.getItem('bugHistory');
    if(history) {
        let historyArr = JSON.parse(history);
        historyArr.unshift(logEntry);
        if(historyArr.length > 50) historyArr.pop();
        localStorage.setItem('bugHistory', JSON.stringify(historyArr));
    } else {
        localStorage.setItem('bugHistory', JSON.stringify([logEntry]));
    }
    
    return {
        success: true,
        bug: bugName,
        target: targetNumber,
        sender: senderNumber,
        timestamp: logEntry.timestamp,
        details: result
    };
};

// Function ambil history bug
window.getBugHistory = function() {
    let history = localStorage.getItem('bugHistory');
    return history ? JSON.parse(history) : [];
};

// Function clear history
window.clearBugHistory = function() {
    localStorage.removeItem('bugHistory');
    return { success: true, message: "History bug telah dihapus" };
};

// Function test bug (tanpa kirim ke target)
window.testBug = function(bugName) {
    let bugFunc = bugFunctions[bugName];
    if(!bugFunc) {
        return { exists: false };
    }
    return {
        exists: true,
        method: bugFunc("test_target", "test_sender").method,
        details: bugFunc("test_target", "test_sender")
    };
};

// Function get all bug list
window.getAllBugs = function() {
    return bugList.map(bug => ({
        name: bug,
        exists: !!bugFunctions[bug],
        method: bugFunctions[bug] ? bugFunctions[bug]("sample", "sample").method : null
    }));
};