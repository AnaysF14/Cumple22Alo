document.querySelectorAll('.polaroid').forEach(card => {
    card.addEventListener('click', function() {
        if(!this.classList.contains('flipped')) {
            // Aquí puedes llamar a una función de confeti pequeña
            confetti({
                particleCount: 20,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ffc2d1', '#ff8fab']
            });
        }
    });
});