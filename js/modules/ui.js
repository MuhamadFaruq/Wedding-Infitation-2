function initUI() {
    // Reveal Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Carousel
    let cur = 0;
    const track = document.getElementById('track-lux');
    const slides = document.querySelectorAll('.slide-lux');
    
    if (track && slides.length > 0) {
        setInterval(() => {
            cur = (cur + 1) % (slides.length - 2); 
            const w = slides[0].getBoundingClientRect().width;
            track.style.transform = `translateX(-${cur * w}px)`;
        }, 4000);
    }

    // URL Guest Name
    const u = new URLSearchParams(window.location.search);
    const g = u.get('to');
    if(g) {
        const guestEl = document.getElementById('guest-name-lux');
        if (guestEl) guestEl.innerText = g;
    }
}

function copyText(text, toastId) {
    navigator.clipboard.writeText(text).then(() => {
        const t = document.getElementById(toastId);
        if (t) {
            t.style.display = 'block';
            setTimeout(() => t.style.display = 'none', 3000);
        }
    });
}
