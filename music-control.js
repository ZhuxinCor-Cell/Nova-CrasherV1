// ========== MUSIC CONTROL ==========

let audioEl = document.getElementById("bgMusic");
let musicBtn = document.getElementById("musicToggle");
let isMusicPlaying = false;

if(musicBtn && audioEl) {
    musicBtn.onclick = () => {
        if(isMusicPlaying) {
            audioEl.pause();
            musicBtn.innerHTML = "MUSIC OFF";
            isMusicPlaying = false;
        } else {
            audioEl.play().then(() => {
                musicBtn.innerHTML = "MUSIC ON";
                isMusicPlaying = true;
            }).catch(() => {});
        }
    };
}