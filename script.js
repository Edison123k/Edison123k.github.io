const contenedorCorazones = document.querySelector('.contenedor-corazones');

function crearCorazon() {
    const corazon = document.createElement('div');
    corazon.classList.add('corazon');
    corazon.style.left = Math.random() * 100 + 'vw';
    corazon.style.animationDelay = Math.random() * 2 + 's';
    corazon.style.setProperty('--random', Math.random());
    contenedorCorazones.appendChild(corazon);

    corazon.addEventListener('animationend', () => {
        corazon.remove();
    });
}

setInterval(crearCorazon, 200);