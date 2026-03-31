const envelope = document.getElementById('envelope');
const btnSi = document.getElementById('btnSi');
const btnNo = document.getElementById('btnNo');
const btnFlowers = document.getElementById('btnVerDetalle');

envelope.addEventListener('click', () => {
    envelope.classList.add('open');
});

btnNo.addEventListener('mouseover', () => {
    if (envelope.classList.contains('open')) {
        btnNo.classList.add('no-escapista');
        const x = Math.random() * (window.innerWidth - btnNo.clientWidth);
        const y = Math.random() * (window.innerHeight - btnNo.clientHeight);
        btnNo.style.left = x + 'px';
        btnNo.style.top = y + 'px';
    }
});

btnSi.addEventListener('click', (e) => {
    e.stopPropagation();
    const preguntaText = document.querySelector('.pregunta');
    preguntaText.innerHTML = "<strong>¡Sabía que dirías que sí! ❤️ Te quiero mucho.</strong>";
    preguntaText.style.color = "#ff4d6d";

    setInterval(() => crearElemento('❤️', 'heart-anim'), 200);
    
    btnSi.style.display = 'none';
    btnNo.style.display = 'none';
});

btnFlowers.addEventListener('click', (e) => {
    e.stopPropagation();
    btnFlowers.textContent = "Flores para ti... 🌸";
    setInterval(() => {
        const flores = ['🌸', '🌺', '🌻', '🌹', '💐', '🌷'];
        const f = flores[Math.floor(Math.random() * flores.length)];
        crearElemento(f, 'flower-anim');
    }, 150);
});

function crearElemento(emoji, clase) {
    const el = document.createElement('div');
    el.classList.add(clase);
    el.innerHTML = emoji;
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (Math.random() * 3 + 2) + 's';
    el.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
}