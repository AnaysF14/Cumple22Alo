function startGlowStars() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    setInterval(() => {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Posición aleatoria
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3 + 2 + 'px'; // Tamaño de las estrellas
        
        star.style.left = x + 'vw';
        star.style.top = y + 'vh';
        star.style.width = size;
        star.style.height = size;
        
        // Duración aleatoria para que brillen en tiempos distintos
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        
        container.appendChild(star);

        // Eliminar la estrella después de la animación para no saturar
        setTimeout(() => {
            star.remove();
        }, 3000);
    }, 200); // Crea una estrella cada 200 milisegundos
}

// Iniciar los destellos al cargar la página
window.onload = startGlowStars;

function openEnvelope(element, type) {
    element.classList.add('open');
    setTimeout(() => {
        document.getElementById('modal-body').innerHTML = contents[type];
        document.getElementById('modal').style.display = 'block';
        // Reset del sobre para poder reabrir
        setTimeout(() => element.classList.remove('open'), 1000);
    }, 1200);
}

function revealSurprise() {
    document.getElementById('main-gift').style.display = 'none';
    document.getElementById('surprise').style.display = 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

