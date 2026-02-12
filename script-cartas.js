const universe = document.getElementById('universe');
const canvas = document.getElementById('constellationCanvas');
const ctx = canvas.getContext('2d');
const numStars = 22;
const starsArray = [];

const frasesGalacticas = [
    "Eres el evento más brillante de este universo.",
    "Tu luz viaja a través del tiempo.",
    "Incluso en la oscuridad, brillas con luz propia.",
    "Eres una constelación de sueños hecha realidad.",
    "Tu energía hace que el universo conspire a tu favor.",
    "Eres más que suficiente.",
    "Estás hecha para brillar.",
    "Eres polvo de estrellas con un corazón de oro.",
    "Las mejores personas llegan sin buscarlas",
    "Un universo entero vive dentro de ti.",
    "Eligete, todas las veces.",
    "Tu brillo es infinito y eterno.",
    "Que lindo fue coincidir contigo entre tanto caos.",
    "Tu belleza es etérea.",
    "Tu sonrisa ilumina más que una supernova.",
    "Te admiro por lo mucho que sé que te esfuerzas todo los días.",
    "Sigue viajando hacia tus sueños.",
    "Te mereces el amor que siempre intentas darle a los demás.",
    "Tu alegría es una explosión estelar.",
    "Naciste para brillar entre las estrellas.",
    "Te va a ir bien, tienes un corazón bonito.",
    "Eres una mujer extraordinaria."
];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Si se rota el móvil, reajustar posiciones para que nada quede fuera
    starsArray.forEach(star => {
        if (star.x > window.innerWidth) star.x = window.innerWidth - star.radius;
        if (star.y > window.innerHeight) star.y = window.innerHeight - star.radius;
    });
}
window.addEventListener('resize', resize);
resize();

class Star {
    constructor(id) {
        this.id = id;
        // Radio dinámico según el tamaño de pantalla
        this.radius = window.innerWidth < 768 ? 25 : 37; 
        
        // Spawn dentro de límites visibles
        this.x = Math.random() * (window.innerWidth - this.radius * 2) + this.radius;
        this.y = Math.random() * (window.innerHeight - this.radius * 2) + this.radius;
        
        // Velocidad sutil para fluidez elegante
        this.vx = (Math.random() - 0.5) * 0.25; 
        this.vy = (Math.random() - 0.5) * 0.25;

        this.el = document.createElement('div');
        this.el.className = 'star-photo';
        this.el.innerHTML = `<img src="foto${id}.jpeg" alt="Foto ${id}" onerror="this.src='https://via.placeholder.com/150'">`;
        universe.appendChild(this.el);

        this.el.onclick = () => {
            this.el.classList.add('star-active');
            setTimeout(() => this.el.classList.remove('star-active'), 500);
            openModal(`foto${id}.jpeg`, id - 1);
        };
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Rebote suave contra bordes exactos
        if (this.x < this.radius || this.x > window.innerWidth - this.radius) this.vx *= -1;
        if (this.y < this.radius || this.y > window.innerHeight - this.radius) this.vy *= -1;

        // Movimiento por GPU para máxima fluidez
        this.el.style.transform = `translate3d(${this.x - this.radius}px, ${this.y - this.radius}px, 0)`;
    }
}

// Crear estrellas
for (let i = 1; i <= numStars; i++) {
    starsArray.push(new Star(i));
}

function drawLines() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Estética de líneas: más finas en móvil
    const maxDist = window.innerWidth < 768 ? 160 : 250;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "rgba(173, 216, 230, 0.8)";
    ctx.lineWidth = window.innerWidth < 768 ? 0.8 : 1.2;

    for (let i = 0; i < starsArray.length; i++) {
        for (let j = i + 1; j < starsArray.length; j++) {
            const dx = starsArray[i].x - starsArray[j].x;
            const dy = starsArray[i].y - starsArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDist) {
                let opacity = 1 - (distance / maxDist);
                ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.3})`;
                ctx.beginPath();
                ctx.moveTo(starsArray[i].x, starsArray[i].y);
                ctx.lineTo(starsArray[j].x, starsArray[j].y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    starsArray.forEach(star => star.update());
    drawLines();
    requestAnimationFrame(animate);
}

animate();

function openModal(src, index) {
    const modal = document.getElementById("photoModal");
    const fullPhoto = document.getElementById("fullPhoto");
    const caption = document.getElementById("caption");
    
    modal.style.display = "flex";
    fullPhoto.src = src;
    caption.innerText = frasesGalacticas[index] || "Brillando en el infinito.";
}

document.querySelector(".close").onclick = () => {
    document.getElementById("photoModal").style.display = "none";
};