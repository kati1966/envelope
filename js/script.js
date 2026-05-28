document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.querySelector('.envelope');
    const hint = document.querySelector('.hint');

    if (!envelope) return;

    envelope.addEventListener('click', () => {
        const isOpen = envelope.classList.toggle('open');
        
        if (hint) {
            hint.textContent = isOpen ? 'Click to close 💌' : 'Click to open 💌';
            hint.style.opacity = '1';
        }
    });
});