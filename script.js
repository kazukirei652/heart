const container = document.getElementById('heart-container');
const words = "I Miss You"
const totalElements = 60;

for (let i = 0; i <totalElements; i++){
    const span = document.createElement('span');
    span.className = 'love-text';
    span.innerText = words;

    //angle for each element
    const t = (i / totalElements) * 2 * Math.PI;

    // Parametric equations for a heart shape
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

    //Scale and position the heart
    const scale=7;
    span.style.left = `${50 + x * scale}%`;
    span.style.top = `${45 + y * scale}%`; 

    // Add some random delay to make it look organic
    span.style.animationDelay = '${Math.random() * 2}s';

    container.appendChild(span);
}