
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// ===============================
// RAID CALCULATOR
// ===============================

const targets = [
    { id: 'wood', name: 'Деревянная стена', r: 2, c: 1, s: 3, sulf: 2800, count: 0 },
    { id: 'stone', name: 'Каменная стена', r: 4, c: 2, s: 10, sulf: 5600, count: 0 },
    { id: 'metal', name: 'Железная стена', r: 8, c: 4, s: 23, sulf: 11200, count: 0 },
    { id: 'hqm', name: 'МВК стена', r: 15, c: 8, s: 46, sulf: 21000, count: 0 },
    { id: 'wooddoor', name: 'Деревянная дверь', r: 1, c: 1, s: 2, sulf: 1400, count: 0 },
    { id: 'metaldoor', name: 'Железная дверь', r: 2, c: 1, s: 4, sulf: 2800, count: 0 },
    { id: 'garage', name: 'Гаражная дверь', r: 3, c: 2, s: 9, sulf: 4400, count: 0 }
];

function render() {
    const grid = document.getElementById('raid-grid');
    if (!grid) return;

    grid.innerHTML = targets.map((t, i) => `
        <div class="box">
            <h4>${t.name}</h4>
            <div class="counter">
                <button type="button" onclick="upd(${i}, -1)">-</button>
                <span>${t.count}</span>
                <button type="button" onclick="upd(${i}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

function upd(i, delta) {
    if (!targets[i]) return;

    targets[i].count = Math.max(0, targets[i].count + delta);
    render();
    calc();
}

function resetAll() {
    targets.forEach(t => t.count = 0);
    render();
    calc();
}

function calc() {
    let r = 0;
    let c = 0;
    let s = 0;
    let sulf = 0;

    targets.forEach(t => {
        r += t.r * t.count;
        c += t.c * t.count;
        s += t.s * t.count;
        sulf += t.sulf * t.count;
    });

    const rockets = document.getElementById('res-rockets');
    const c4 = document.getElementById('res-c4');
    const satchel = document.getElementById('res-satchel');
    const sulfur = document.getElementById('res-sulfur');

    if (rockets) rockets.innerText = r + ' шт.';
    if (c4) c4.innerText = c + ' шт.';
    if (satchel) satchel.innerText = s + ' шт.';

    if (sulfur) {
        sulfur.innerHTML =
            sulf.toLocaleString('ru-RU') +
            ' <img src="images/sulfur.png" class="sulfur-icon">';
    }
}

// Делаем функции доступными для HTML-кнопок
window.upd = upd;
window.resetAll = resetAll;

// ===============================
// NAVIGATION
// ===============================

function moveSlider(btn) {
    const slider = document.getElementById('nav-slider');
    if (!slider || !btn) return;

    slider.style.width = btn.offsetWidth + 'px';
    slider.style.height = btn.offsetHeight + 'px';
    slider.style.transform =
        `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
}

function setActive(id) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.getElementById(id);

    if (activeBtn) {
        activeBtn.classList.add('active');
        moveSlider(activeBtn);
    }
}

window.addEventListener('scroll', () => {
    const pos = window.scrollY + 180;

    const calcEl = document.getElementById('sec-calc');
    const playEl = document.getElementById('sec-play');

    if (!calcEl || !playEl) return;

    if (pos >= playEl.offsetTop) {
        setActive('btn-play');
    } else if (pos >= calcEl.offsetTop) {
        setActive('btn-calc');
    } else {
        setActive('btn-home');
    }
});

window.addEventListener('load', () => {
    const activeBtn = document.querySelector('.nav-btn.active');
    if (activeBtn) moveSlider(activeBtn);
});

window.addEventListener('resize', () => {
    const activeBtn = document.querySelector('.nav-btn.active');
    if (activeBtn) moveSlider(activeBtn);
});

// ===============================
// 3D SHOWCASE
// ===============================

function initWeaponViewer() {
    const viewer = document.getElementById('weapon-viewer');

    if (!viewer) {
        console.warn('Не найден элемент weapon-viewer');
        return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090909);

    const camera = new THREE.PerspectiveCamera(
        45,
        viewer.clientWidth / viewer.clientHeight,
        0.1,
        100
    );

    camera.position.set(0, 2, 6);

    const renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setSize(viewer.clientWidth, viewer.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    viewer.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(3, 5, 5);
    scene.add(light);

    // Временная 3D-модель для проверки отображения
    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 120, 16);

    const material = new THREE.MeshStandardMaterial({
        color: 0xce422b,
        metalness: 0.7,
        roughness: 0.3
    });

    const object = new THREE.Mesh(geometry, material);
    scene.add(object);

    function animate() {
        requestAnimationFrame(animate);

        object.rotation.y += 0.008;
        object.rotation.x += 0.003;

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        const width = viewer.clientWidth;
        const height = viewer.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
    });
}

// ===============================
// START
// ===============================

render();
calc();
initWeaponViewer();
