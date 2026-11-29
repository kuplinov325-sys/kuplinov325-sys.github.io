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
    let r = 0, c = 0, s = 0, sulf = 0;
    targets.forEach(t => {
        r += t.r * t.count;
        c += t.c * t.count;
        s += t.s * t.count;
        sulf += t.sulf * t.count;
    });
    document.getElementById('res-rockets').innerText = r + ' шт.';
    document.getElementById('res-c4').innerText = c + ' шт.';
    document.getElementById('res-satchel').innerText = s + ' шт.';
    document.getElementById('res-sulfur').innerHTML = sulf.toLocaleString('ru-RU') + ' <img src="images/sulfur.png" class="sulfur-icon">';
}

function moveSlider(btn) {
    const slider = document.getElementById('nav-slider');
    if (!slider || !btn) return;
    slider.style.width = btn.offsetWidth + 'px';
    slider.style.height = btn.offsetHeight + 'px';
    slider.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
}

function setActive(id) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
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

    if (pos >= playEl.offsetTop) setActive('btn-play');
    else if (pos >= calcEl.offsetTop) setActive('btn-calc');
    else setActive('btn-home');
});

window.addEventListener('load', () => {
    const activeBtn = document.querySelector('.nav-btn.active');
    if (activeBtn) moveSlider(activeBtn);
});

window.addEventListener('resize', () => {
    const activeBtn = document.querySelector('.nav-btn.active');
    if (activeBtn) moveSlider(activeBtn);
});

render();
