document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    
    if(form) {
        form.addEventListener('submit', () => {
            const btn = form.querySelector('button[type="submit"]');
            btn.textContent = 'Analyzing...';
            btn.disabled = true;
        });
    }
});
