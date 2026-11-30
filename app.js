const targets = [
    { id: 'wood', name: 'Деревянная стена', img: 'images/wood.png', r: 2, c: 1, s: 3, sulf: 2800, count: 0 },
    { id: 'stone', name: 'Каменная стена', img: 'images/stone.png', r: 4, c: 2, s: 10, sulf: 5600, count: 0 },
    { id: 'metal', name: 'Железная стена', img: 'images/metal.png', r: 8, c: 4, s: 23, sulf: 11200, count: 0 },
    { id: 'hqm', name: 'МВК стена', img: 'images/hqm.png', r: 15, c: 8, s: 46, sulf: 21000, count: 0 },
    { id: 'wooddoor', name: 'Деревянная дверь', img: 'images/wooddoor.png', r: 1, c: 1, s: 2, sulf: 1400, count: 0 },
    { id: 'metaldoor', name: 'Железная дверь', img: 'images/metaldoor.png', r: 2, c: 1, s: 4, sulf: 2800, count: 0 },
    { id: 'garage', name: 'Гаражная дверь', img: 'images/garage.png', r: 3, c: 2, s: 9, sulf: 4400, count: 0 }
];

const defaultStats = [
    { id: 'kills', name: '⚔️ Убийства', value: 0, step: 1 },
    { id: 'deaths', name: '💀 Смерти', value: 0, step: 1 },
    { id: 'raids', name: '💥 Рейды', value: 0, step: 1 },
    { id: 'hours', name: '⏱️ Часы в вайпе', value: 0, step: 1 }
];

let playerStats = JSON.parse(localStorage.getItem('rustme_stats')) || JSON.parse(JSON.stringify(defaultStats));
let isClickScrolling = false;
let currentActiveId = 'btn-home';

function render() {
    const grid = document.getElementById('raid-grid');
    if (!grid) return;
    grid.innerHTML = targets.map((t, i) => `
        <div class="box ${t.count > 0 ? 'active-target' : ''}">
            <div class="target-img-wrap">
                <img src="${t.img}" alt="${t.name}" class="target-img">
            </div>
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
    document.getElementById('res-sulfur').innerHTML = sulf.toLocaleString('ru-RU') + ' <img src="images/sulfur.png" class="sulfur-icon" alt="">';
}

function renderStats() {
    const grid = document.getElementById('stats-grid');
    if (!grid) return;

    grid.innerHTML = playerStats.map((s, i) => `
        <div class="box">
            <h4>${s.name}</h4>
            <div class="counter">
                <button type="button" onclick="updStat(${i}, -${s.step})">-</button>
                <span>${s.value}</span>
                <button type="button" onclick="updStat(${i}, ${s.step})">+</button>
            </div>
        </div>
    `).join('');

    const kills = playerStats.find(s => s.id === 'kills').value;
    const deaths = playerStats.find(s => s.id === 'deaths').value;
    const kd = deaths === 0 ? kills.toFixed(2) : (kills / deaths).toFixed(2);

    const kdEl = document.getElementById('stat-kd');
    if (kdEl) kdEl.innerText = kd;

    let rank = 'Новичок';
    if (kills >= 100) rank = 'Легенда вайпа';
    else if (kills >= 50) rank = 'Опытный рейдер';
    else if (kills >= 15) rank = 'Боец';

    const rankEl = document.getElementById('stat-rank');
    if (rankEl) rankEl.innerText = rank;
}

function updStat(i, delta) {
    playerStats[i].value = Math.max(0, playerStats[i].value + delta);
    localStorage.setItem('rustme_stats', JSON.stringify(playerStats));
    renderStats();
}

function saveNick() {
    const nickInput = document.getElementById('player-nick');
    if (!nickInput) return;
    const nick = nickInput.value.trim();
    localStorage.setItem('rustme_nick', nick);
    const displayEl = document.getElementById('stat-nick-display');
    if (displayEl) displayEl.innerText = nick || 'Не указан';
}

function openOfficialProfile() {
    const nickInput = document.getElementById('player-nick');
    const nick = nickInput ? nickInput.value.trim() : '';
    if (!nick) {
        alert('Сначала введи ник игрока!');
        return;
    }
    window.open(`https://rustme.net{encodeURIComponent(nick)}`, '_blank');
}

function resetStats() {
    playerStats = JSON.parse(JSON.stringify(defaultStats));
    localStorage.setItem('rustme_stats', JSON.stringify(playerStats));
    renderStats();
}

function moveSlider(btn) {
    const slider = document.getElementById('nav-slider');
    if (!slider || !btn) return;
    slider.style.width = Math.round(btn.offsetWidth) + 'px';
    slider.style.height = Math.round(btn.offsetHeight) + 'px';
    slider.style.transform = `translate3d(${Math.round(btn.offsetLeft)}px, ${Math.round(btn.offsetTop)}px, 0)`;
}

function setActive(id, fromClick = false) {
    if (fromClick) {
        isClickScrolling = true;
    }

    if (currentActiveId === id && !fromClick) return;
    currentActiveId = id;

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById(id);
    if (activeBtn) {
        activeBtn.classList.add('active');
        moveSlider(activeBtn);
    }
}

window.addEventListener('scrollend', () => {
    isClickScrolling = false;
});

window.addEventListener('wheel', () => { isClickScrolling = false; }, { passive: true });
window.addEventListener('touchstart', () => { isClickScrolling = false; }, { passive: true });

window.addEventListener('scroll', () => {
    const topBtn = document.getElementById('scroll-top');
    if (topBtn) {
        if (window.scrollY > 250) topBtn.classList.add('show');
        else topBtn.classList.remove('show');
    }

    if (isClickScrolling) return;

    const pos = window.scrollY + 180;
    const aboutEl = document.getElementById('sec-about');
    const calcEl = document.getElementById('sec-calc');
    const statsEl = document.getElementById('sec-stats');
    const playEl = document.getElementById('sec-play');
    if (!calcEl || !playEl) return;

    if (pos >= playEl.offsetTop) setActive('btn-play');
    else if (statsEl && pos >= statsEl.offsetTop) setActive('btn-stats');
    else if (pos >= calcEl.offsetTop) setActive('btn-calc');
    else if (aboutEl && pos >= aboutEl.offsetTop) setActive('btn-about');
    else setActive('btn-home');
}, { passive: true });


window.addEventListener('load', () => {
    const savedNick = localStorage.getItem('rustme_nick') || '';
    const nickInput = document.getElementById('player-nick');
    if (nickInput) {
        nickInput.value = savedNick;
const displayEl = document.getElementById('stat-nick-display');
if (displayEl) displayEl.innerText = savedNick || 'Не указан';
}
const activeBtn = document.querySelector('.nav-btn.active');
if (activeBtn) moveSlider(activeBtn);
});
window.addEventListener('resize', () => {
const activeBtn = document.querySelector('.nav-btn.active');
if (activeBtn) moveSlider(activeBtn);
});
render();
renderStats();
function scrollToTop() {
    setActive('btn-home', true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', () => {
    const topBtn = document.getElementById('scroll-top');
    if (!topBtn) return;
    if (window.scrollY > 250) {
        topBtn.classList.add('show');
    } else {
        topBtn.classList.remove('show');
    }
}, { passive: true });
function copyCmd(el, text) {
    navigator.clipboard.writeText(text).then(() => {
        const tag = el.querySelector('.copy-tag');
        const oldText = tag.innerText;
        el.classList.add('copied');
        tag.innerText = '✓ Готово';

        setTimeout(() => {
            el.classList.remove('copied');
            tag.innerText = oldText;
        }, 1200);
    });
}
(function initRedWeb() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w, h;
    const nodes = [];
    const nodeCount = 70; // Количество точек паутины
    const maxDist = 145;  // Максимальная длина линии между точками
    const mouse = { x: null, y: null, radius: 180 };

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    resize();

    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.75,
            vy: (Math.random() - 0.5) * 0.75,
            r: Math.random() * 1.8 + 1
        });
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            a.x += a.vx;
            a.y += a.vy;

            if (a.x < 0 || a.x > w) a.vx *= -1;
            if (a.y < 0 || a.y > h) a.vy *= -1;

            // Рисуем узел (точку)
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 90, 65, 0.75)';
            ctx.fill();

            // Соединяем линиями с соседними точками
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    const opacity = (1 - dist / maxDist) * 0.45;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(206, 66, 43, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }

            // Соединяем линиями с курсором мышки
            if (mouse.x !== null && mouse.y !== null) {
                const dx = a.x - mouse.x;
                const dy = a.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < mouse.radius) {
                    const opacity = (1 - dist / mouse.radius) * 0.75;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(255, 107, 82, ${opacity})`;
                    ctx.lineWidth = 1.2;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(draw);
    }

    draw();
})();
(function initRedSpiderWeb() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w, h;
    const points = [];
    const totalPoints = 85;
    const linkDist = 160;
    const mouse = { x: null, y: null, radius: 200 };

    // Переменные для анимации появления при заходе
    let webProgress = 0; // От 0 (пусто) до 1 (полная паутина)
    let activeCount = 0; // Сколько узлов уже появилось

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    resize();

    // Создаём точки в центре экрана, чтобы при старте они эффектно разлетались по всему фону
    for (let i = 0; i < totalPoints; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.8 + 0.3;
        points.push({
            x: w / 2 + (Math.random() - 0.5) * 80,
            y: h / 2 + (Math.random() - 0.5) * 80,
            targetX: Math.random() * w,
            targetY: Math.random() * h,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            spawned: false
        });
    }

    function animate() {
        ctx.clearRect(0, 0, w, h);

        // Постепенно выпускаем точки и проявляем линии в первые 2.5 секунды
        if (activeCount < totalPoints) {
            activeCount = Math.min(totalPoints, activeCount + 1.5);
        }
        if (webProgress < 1) {
            webProgress = Math.min(1, webProgress + 0.008);
        }

        const currentLimit = Math.floor(activeCount);

        for (let i = 0; i < currentLimit; i++) {
            const p1 = points[i];

            // В начале точки плавно разлетаются из центра к своим позициям
            if (webProgress < 0.85) {
                p1.x += (p1.targetX - p1.x) * 0.035;
                p1.y += (p1.targetY - p1.y) * 0.035;
            } else {
                p1.x += p1.vx;
                p1.y += p1.vy;
            }

            if (p1.x < 0 || p1.x > w) p1.vx *= -1;
            if (p1.y < 0 || p1.y > h) p1.vy *= -1;

            for (let j = i + 1; j < currentLimit; j++) {
                const p2 = points[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.hypot(dx, dy);

                if (dist < linkDist) {
                    const alpha = (1 - dist / linkDist) * 0.55 * webProgress;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    // Линия плавно дотягивается от p1 к p2 при старте
                    const drawX = p1.x + (p2.x - p1.x) * webProgress;
                    const drawY = p1.y + (p2.y - p1.y) * webProgress;
                    ctx.lineTo(drawX, drawY);
                    ctx.strokeStyle = `rgba(220, 50, 35, ${alpha})`;
                    ctx.lineWidth = 1.1;
                    ctx.stroke();
                }
            }

            // Линии к курсору мышки
            if (mouse.x !== null && mouse.y !== null) {
                const dx = p1.x - mouse.x;
                const dy = p1.y - mouse.y;
                const dist = Math.hypot(dx, dy);

                if (dist < mouse.radius) {
                    const alpha = (1 - dist / mouse.radius) * 0.85 * webProgress;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(255, 75, 55, ${alpha})`;
                    ctx.lineWidth = 1.3;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
})();
