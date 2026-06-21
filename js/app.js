// Application Orchestrator

function enterInvite() {
    const splash = document.getElementById('splash-screen');
    const audio = document.getElementById('bg-audio');
    const musicBtn = document.getElementById('music-lux');
    
    splash.classList.add('fade-out');
    audio.play().catch(() => console.log("Autoplay blocked"));
    musicBtn.style.display = 'flex';
    document.body.style.overflow = 'auto';
    
    // Initialize shared modules
    initUI();
    initTimer(CONFIG.event.targetDate);
}

function copyLux() {
    copyText(CONFIG.gift.accountNumber, 'toast-lux');
}

// Event Listeners and Initial State
document.addEventListener('DOMContentLoaded', () => {
    // Music Toggle
    const a = document.getElementById('bg-audio');
    const mi = document.getElementById('music-icon-lux');
    const mBtn = document.getElementById('music-lux');

    if (mBtn) {
        mBtn.onclick = () => {
            if(a.paused) { a.play(); mi.classList.add('music-spin'); }
            else { a.pause(); mi.classList.remove('music-spin'); }
        };
    }

    // RSVP
    const rsvpForm = document.getElementById('form-lux');
    if (rsvpForm) {
        rsvpForm.onsubmit = (e) => {
            e.preventDefault();
            rsvpForm.style.display = 'none';
            document.getElementById('succ-lux').style.display = 'block';
        };
    }

    // Global Calendar Link
    const cTitle = encodeURIComponent(`The Wedding of ${CONFIG.couple.groom} & ${CONFIG.couple.bride}`);
    const cLoc = encodeURIComponent(CONFIG.event.reception.location);
    const cDate = "20261212T080000Z/20261212T140000Z";
    const calLink = document.getElementById('cal-lux');
    if (calLink) {
        calLink.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${cTitle}&dates=${cDate}&location=${cLoc}&details=Official Invitation`;
    }
});
