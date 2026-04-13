const planets = [
    {
        id: 'sun', name: 'The Sun', sizeKey: '1.4 million km', distanceKey: '0 km', periodKey: 'N/A',
        size: 100,
        distance: 0,
        period: 0,
        color: 'radial-gradient(circle at center, #fff 0%, #fcd600 30%, #ff8c00 100%)',
        desc: 'The star at the center of the Solar System. It is a nearly perfect sphere of hot plasma, central to all life on Earth.',
        isSun: true
    },
    {
        id: 'mercury', name: 'Mercury', sizeKey: '4,879 km', distanceKey: '57.9 million km', periodKey: '88 days',
        size: 14, distance: 80, period: 2,
        color: 'radial-gradient(circle at 30% 30%, #b5b5b5, #5e5e5e)',
        desc: 'The smallest planet in the Solar System and the closest to the Sun. Its surface is heavily cratered.'
    },
    {
        id: 'venus', name: 'Venus', sizeKey: '12,104 km', distanceKey: '108.2 million km', periodKey: '225 days',
        size: 24, distance: 130, period: 5,
        color: 'radial-gradient(circle at 30% 30%, #e8c39e, #a36b36)',
        desc: 'The second planet from the Sun. It has a thick, toxic atmosphere filled with carbon dioxide and it’s perpetually shrouded in thick clouds of sulfuric acid.'
    },
    {
        id: 'earth', name: 'Earth', sizeKey: '12,742 km', distanceKey: '149.6 million km', periodKey: '365.25 days',
        size: 26, distance: 190, period: 8,
        color: 'radial-gradient(circle at 30% 30%, #4b95f2 0%, #1e5ba8 60%, #103366 100%)',
        desc: 'Our home planet is the only place we know of so far that’s inhabited by living things. It\'s also the only planet with liquid water on the surface.',
        moons: [
            { id: 'moon', size: 6, distance: 25, period: 0.8, color: '#bbb' }
        ]
    },
    {
        id: 'mars', name: 'Mars', sizeKey: '6,779 km', distanceKey: '227.9 million km', periodKey: '687 days',
        size: 18, distance: 250, period: 15,
        color: 'radial-gradient(circle at 30% 30%, #e66a45, #852206)',
        desc: 'The Red Planet. It\'s a dusty, cold, desert world with a very thin atmosphere. It has seasons, polar ice caps, volcanoes, canyons, and weather.'
    },
    {
        id: 'jupiter', name: 'Jupiter', sizeKey: '139,820 km', distanceKey: '778.5 million km', periodKey: '11.9 years',
        size: 56, distance: 380, period: 30,
        color: 'radial-gradient(circle at 30% 30%, #c9a589, #8a5a3a, #523420)',
        desc: 'The largest planet in the solar system. It\'s a gas giant with a Great Red Spot, a storm that\'s been raging for hundreds of years.'
    },
    {
        id: 'saturn', name: 'Saturn', sizeKey: '116,460 km', distanceKey: '1.4 billion km', periodKey: '29.5 years',
        size: 48, distance: 510, period: 45,
        color: 'radial-gradient(circle at 30% 30%, #e6ce9e, #ab8d52)',
        desc: 'Adorned with a dazzling, complex system of icy rings, Saturn is unique in our solar system.',
        hasRings: true
    },
    {
        id: 'uranus', name: 'Uranus', sizeKey: '50,724 km', distanceKey: '2.9 billion km', periodKey: '84 years',
        size: 34, distance: 640, period: 60,
        color: 'radial-gradient(circle at 30% 30%, #90e0ef, #0077b6)',
        desc: 'Uranus rotates at a nearly 90-degree angle from the plane of its orbit. This unique tilt makes Uranus appear to spin on its side.'
    },
    {
        id: 'neptune', name: 'Neptune', sizeKey: '49,244 km', distanceKey: '4.5 billion km', periodKey: '165 years',
        size: 32, distance: 750, period: 90,
        color: 'radial-gradient(circle at 30% 30%, #2b55ba, #0b2363)',
        desc: 'Dark, cold, and whipped by supersonic winds, ice giant Neptune is the eighth and most distant planet in our solar system.'
    }
];

const solarSystem = document.getElementById('solar-system');
const starsContainer = document.getElementById('stars-container');

// State
let zoomLevel = 0.8;
let baseSpeedMultiplier = 1;
let isPaused = false;
let isDragging = false;
let startX, startY;
let translateX = 0, translateY = 0;
let currentSpeech = null;

// Initialize Stars
function createStars() {
    for (let i = 0; i < 400; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.width = star.style.height = `${Math.random() * 2}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDuration = `${Math.random() * 3 + 1}s`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        starsContainer.appendChild(star);
    }
}

// Initialize Planets
function createPlanets() {
    planets.forEach(p => {
        if (p.isSun) {
            const sun = document.createElement('div');
            sun.classList.add('sun');
            sun.style.width = sun.style.height = `${p.size}px`;
            sun.addEventListener('click', () => openInfoModal(p));
            solarSystem.appendChild(sun);
            return;
        }

        // Orbit Line
        const orbitLine = document.createElement('div');
        orbitLine.classList.add('orbit');
        orbitLine.style.width = orbitLine.style.height = `${p.distance * 2}px`;
        solarSystem.appendChild(orbitLine);

        // Orbit Container (Rotates)
        const orbitContainer = document.createElement('div');
        orbitContainer.classList.add('orbit-container');
        orbitContainer.style.animationDuration = `${p.period}s`;
        orbitContainer.dataset.baseDuration = p.period;

        // Wrapper for planet to offset by distance
        const planetWrapper = document.createElement('div');
        planetWrapper.style.position = 'absolute';
        planetWrapper.style.transform = `translateX(${p.distance}px)`;

        // Planet itself
        const planet = document.createElement('div');
        planet.classList.add('planet');
        planet.style.width = planet.style.height = `${p.size}px`;
        planet.style.background = p.color;

        // Saturn Rings
        if (p.hasRings) {
            const ring = document.createElement('div');
            ring.style.position = 'absolute';
            ring.style.top = '50%';
            ring.style.left = '50%';
            ring.style.transform = 'translate(-50%, -50%) rotate(75deg)';
            ring.style.width = `${p.size * 2.3}px`;
            ring.style.height = `${p.size * 0.4}px`;
            ring.style.border = '6px solid rgba(230, 206, 158, 0.4)';
            ring.style.borderRadius = '50%';
            ring.style.boxShadow = '0 0 10px rgba(230, 206, 158, 0.3), inset 0 0 10px rgba(230, 206, 158, 0.2)';
            ring.style.pointerEvents = 'none';
            planet.appendChild(ring);
        }

        // Earth Moons
        if (p.moons) {
            p.moons.forEach(m => {
                const moonOrbitContainer = document.createElement('div');
                moonOrbitContainer.classList.add('moon-orbit-container');
                moonOrbitContainer.style.animationDuration = `${m.period}s`;
                moonOrbitContainer.dataset.baseDuration = m.period;

                const moonOrbit = document.createElement('div');
                moonOrbit.classList.add('moon-orbit');
                moonOrbit.style.width = moonOrbit.style.height = `${m.distance * 2}px`;

                const moonWrapper = document.createElement('div');
                moonWrapper.style.position = 'absolute';
                moonWrapper.style.transform = `translateX(${m.distance}px)`;

                const moon = document.createElement('div');
                moon.classList.add('moon');
                moon.style.width = moon.style.height = `${m.size}px`;
                moon.style.background = m.color;

                moonWrapper.appendChild(moon);
                moonOrbitContainer.appendChild(moonWrapper);

                planet.appendChild(moonOrbit);
                planet.appendChild(moonOrbitContainer);
            });
        }

        planet.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent drag trigger or modal close
            openInfoModal(p);
        });

        planetWrapper.appendChild(planet);
        orbitContainer.appendChild(planetWrapper);
        solarSystem.appendChild(orbitContainer);
    });
}

// Modal Logic
const modal = document.getElementById('info-modal');
const closeModalBtn = document.getElementById('close-modal');
const narrateBtn = document.getElementById('narrate-btn');

function openInfoModal(planetData) {
    document.getElementById('planet-name').textContent = planetData.name;
    document.getElementById('planet-size').textContent = planetData.sizeKey;
    document.getElementById('planet-distance').textContent = planetData.distanceKey;
    document.getElementById('planet-period').textContent = planetData.periodKey;
    document.getElementById('planet-description').textContent = planetData.desc;
    
    modal.classList.remove('hidden');

    // Reset voice if it was playing
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }

    narrateBtn.onclick = () => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            currentSpeech = new SpeechSynthesisUtterance(`${planetData.name}. ${planetData.desc}`);
            currentSpeech.rate = 0.9;
            currentSpeech.lang = 'en-US';
            window.speechSynthesis.speak(currentSpeech);
        } else {
            alert('Text-to-Speech not supported in this browser.');
        }
    };
}

closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }
});

// Controls Logic
const universe = document.getElementById('universe');
const speedControl = document.getElementById('speedControl');
const speedValue = document.getElementById('speedValue');
const playPauseBtn = document.getElementById('playPauseBtn');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');

function updateUniverseTransform() {
    universe.style.transform = `translate(${translateX}px, ${translateY}px) scale(${zoomLevel})`;
}

// Zoom
function zoom(direction) {
    if (direction === 'in' && zoomLevel < 4) zoomLevel += 0.2;
    if (direction === 'out' && zoomLevel > 0.1) zoomLevel -= 0.2;
    updateUniverseTransform();
}

zoomInBtn.addEventListener('click', () => zoom('in'));
zoomOutBtn.addEventListener('click', () => zoom('out'));

// Mouse Wheel Zoom
window.addEventListener('wheel', (e) => {
    if (e.target.closest('.ui-panel') || e.target.closest('.controls-panel') || e.target.closest('.modal-content')) return;
    if (e.deltaY < 0) zoom('in');
    else zoom('out');
});

// Speed
function updateSpeed() {
    baseSpeedMultiplier = parseFloat(speedControl.value);
    speedValue.textContent = `${baseSpeedMultiplier.toFixed(1)}x`;
    
    const elements = document.querySelectorAll('.orbit-container, .moon-orbit-container');
    elements.forEach(el => {
        const baseDuration = parseFloat(el.dataset.baseDuration);
        if (baseSpeedMultiplier === 0 || isPaused) {
            el.style.animationPlayState = 'paused';
        } else {
            const newDuration = baseDuration / baseSpeedMultiplier;
            el.style.animationDuration = `${newDuration}s`;
            el.style.animationPlayState = 'running';
        }
    });
}
speedControl.addEventListener('input', updateSpeed);

// Play / Pause
playPauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    playPauseBtn.innerHTML = isPaused ? '▶ Play' : '⏸ Pause';
    updateSpeed();
});

// Panning / Dragging
document.addEventListener('mousedown', (e) => {
    // ONLY LEFT CLICK
    if (e.button !== 0) return; 
    
    // Allow dragging everywhere except UI panels, modals, planets, and sun
    if (e.target.closest('.planet') || e.target.closest('.sun') || 
        e.target.closest('.ui-panel') || e.target.closest('.controls-panel') || 
        e.target.closest('.modal-content')) {
        return;
    }
    
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
    universe.style.cursor = 'grabbing';
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    updateUniverseTransform();
});

document.addEventListener('mouseup', () => {
    isDragging = false;
    universe.style.cursor = 'grab';
});

// Init
createStars();
createPlanets();
updateUniverseTransform();
updateSpeed();
