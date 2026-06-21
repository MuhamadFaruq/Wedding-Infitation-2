function initTimer(targetDate) {
    const dEl = document.getElementById('d-lux');
    const hEl = document.getElementById('h-lux');
    const mEl = document.getElementById('m-lux');
    const sEl = document.getElementById('s-lux');

    function update() {
        const now = new Date().getTime();
        const diff = targetDate - now;
        
        if (diff < 0) return;

        if(dEl) dEl.innerText = Math.floor(diff / (1000*60*60*24)).toString().padStart(2,'0');
        if(hEl) hEl.innerText = Math.floor((diff % (1000*60*60*24)) / (1000*60*60)).toString().padStart(2,'0');
        if(mEl) mEl.innerText = Math.floor((diff % (1000*60*60)) / (1000*60)).toString().padStart(2,'0');
        if(sEl) sEl.innerText = Math.floor((diff % (1000*60)) / 1000).toString().padStart(2,'0');
    }

    setInterval(update, 1000);
    update();
}
