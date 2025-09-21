document.addEventListener('DOMContentLoaded', () => {
    const flower = document.getElementById('flower');
    const message = document.getElementById('message');
    const backgroundMusic = document.getElementById('background-music');

    // Cargar diferentes etapas de la flor
    const flowerStages = [
        'flower_stage1.png',
        'flower_stage2.png',
        'flower_stage3.png',
        'flower_stage4.png' // Flor completamente crecida
    ];
    let currentStage = 0;

    // Función para hacer crecer la flor
    function growFlower() {
        if (currentStage < flowerStages.length - 1) {
            currentStage++;
            flower.src = flowerStages[currentStage];
            flower.style.transform = `scale(${1 + currentStage * 0.2})`; // Ajusta el factor de escala
            setTimeout(growFlower, 1500); // Espera 1.5 segundos antes de la siguiente etapa
        } else {
            // Cuando la flor ha crecido completamente, muestra el mensaje
            message.classList.remove('hidden');
            message.classList.add('visible');
            backgroundMusic.play(); // Inicia la música cuando el mensaje aparece
        }
    }

    // Inicia el crecimiento de la flor después de un pequeño retraso
    setTimeout(growFlower, 1000); // Espera 1 segundo antes de empezar a crecer
});