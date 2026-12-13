let soundEnabled = true;
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTick() {
    if (!soundEnabled) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(520, audioCtx.currentTime);
    o.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.03);
    g.gain.setValueAtTime(0.08, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.03);
}

function playWin() {
    if (!soundEnabled) return;
    [440, 554, 659, 880].forEach(function(f, i) {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, audioCtx.currentTime + i * 0.08);
        g.gain.setValueAtTime(0.1, audioCtx.currentTime + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.08 + 0.35);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(audioCtx.currentTime + i * 0.08);
        o.stop(audioCtx.currentTime + i * 0.08 + 0.35);
    });
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    document.getElementById('soundBtn').innerText = soundEnabled ? '🔊' : '🔇';
}
let customSkins = JSON.parse(localStorage.getItem('rf_custom_imgs')) || {};

function make3DRender(id, type, c1, c2, glow) {
    if (customSkins[id]) return '<img class="skin-render" src="' + customSkins[id] + '">';
    const cv = document.createElement('canvas');
    cv.width = 240; cv.height = 240;
    const ctx = cv.getContext('2d');
    const bg = ctx.createRadialGradient(120, 120, 10, 120, 120, 105);
    bg.addColorStop(0, glow + '55'); bg.addColorStop(1, 'transparent');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 240, 240);

    ctx.save(); ctx.translate(120, 120);
    if (type === 'ak' || type === 'xbow' || type === 'bow') ctx.rotate(-0.55);
    ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10;

    const grad = ctx.createLinearGradient(-90, -30, 90, 30);
    grad.addColorStop(0, c1); grad.addColorStop(0.5, c2); grad.addColorStop(1, '#0f172a');

    if (type === 'ak') {
        ctx.fillStyle = '#5c2d16'; ctx.fillRect(-105, -6, 38, 16);
        ctx.fillStyle = grad; ctx.fillRect(-68, -12, 85, 22); ctx.fillRect(17, -9, 48, 12);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(65, -5, 38, 5);
        ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.moveTo(-12, 10); ctx.lineTo(6, 10); ctx.lineTo(16, 48); ctx.lineTo(-2, 50); ctx.fill();
    } else if (type === 'xbow') {
        ctx.fillStyle = '#451a03'; ctx.fillRect(-95, -6, 40, 16);
        ctx.fillStyle = grad; ctx.fillRect(-55, -9, 105, 16);
        ctx.strokeStyle = c2; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(38, 0, 52, -1.1, 1.1); ctx.stroke();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(60, -46); ctx.lineTo(-15, 0); ctx.lineTo(60, 46); ctx.stroke();
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(-15, -2, 110, 4);
    } else if (type === 'bow') {
        ctx.strokeStyle = grad; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(-25, 0, 75, -1.15, 1.15); ctx.stroke();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(6, -68); ctx.lineTo(6, 68); ctx.stroke();
        ctx.fillStyle = c2; ctx.fillRect(-15, -2, 105, 4);
    } else if (type === 'door') {
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-56, -78, 112, 156);
        ctx.fillStyle = grad; ctx.fillRect(-48, -70, 44, 140); ctx.fillRect(4, -70, 44, 140);
        ctx.fillStyle = '#090c10'; ctx.fillRect(-38, -56, 24, 18); ctx.fillRect(14, -56, 24, 18);
    } else if (type === 'mask') {
        ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(0, 0, 52, 68, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#090c10'; ctx.fillRect(-32, -22, 22, 12); ctx.fillRect(10, -22, 22, 12);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 16, 28, 0.2, Math.PI - 0.2); ctx.stroke();
    } else {
        ctx.fillStyle = grad; ctx.fillRect(-68, -44, 136, 92);
        ctx.fillStyle = '#090c10'; ctx.fillRect(-68, -10, 136, 14); ctx.fillRect(-42, -44, 16, 92); ctx.fillRect(26, -44, 16, 92);
        ctx.fillStyle = c2; ctx.fillRect(-16, -18, 32, 30);
    }
    ctx.restore();
    return '<img class="skin-render" src="' + cv.toDataURL() + '">';
}
const ALL_ITEMS = [
    { id: 1, weapon: 'Crossbow', skin: 'Notebook', price: 225, hex: '#4b69ff', svg: make3DRender('s1', 'xbow', '#64748b', '#3b82f6', '#4b69ff') },
    { id: 2, weapon: 'Crossbow', skin: 'Quarantine', price: 247, hex: '#4b69ff', svg: make3DRender('s2', 'xbow', '#38bdf8', '#60a5fa', '#4b69ff') },
    { id: 3, weapon: 'Crossbow', skin: 'Cold Hunter', price: 392, hex: '#8847ff', svg: make3DRender('s3', 'xbow', '#38bdf8', '#a855f7', '#8847ff') },
    { id: 4, weapon: 'Crossbow', skin: 'Engraved', price: 432, hex: '#8847ff', svg: make3DRender('s4', 'xbow', '#fde047', '#f59e0b', '#8847ff') },
    { id: 5, weapon: 'Bow', skin: 'Legacy Bow', price: 1043, hex: '#d32ce6', svg: make3DRender('s5', 'bow', '#f59e0b', '#e879f9', '#d32ce6') },
    { id: 6, weapon: 'Crossbow', skin: 'Victoria', price: 1563, hex: '#eb4b4b', svg: make3DRender('s6', 'xbow', '#f87171', '#dc2626', '#eb4b4b') },
    { id: 7, weapon: 'Crossbow', skin: 'Gold Spirit', price: 2352, hex: '#eb4b4b', svg: make3DRender('s7', 'xbow', '#fef08a', '#eab308', '#eb4b4b') },
    { id: 8, weapon: 'SAR', skin: 'Glory SAR', price: 2800, hex: '#d32ce6', svg: make3DRender('s8', 'ak', '#f8fafc', '#fbbf24', '#d32ce6') },
    { id: 9, weapon: 'AK-47', skin: 'Tempered', price: 3500, hex: '#d32ce6', svg: make3DRender('s9', 'ak', '#38bdf8', '#ec4899', '#d32ce6') },
    { id: 10, weapon: 'Double Door', skin: 'From Hell', price: 4200, hex: '#eb4b4b', svg: make3DRender('s10', 'door', '#ef4444', '#7f1d1d', '#eb4b4b') },
    { id: 11, weapon: 'AK-47', skin: 'Alien Red', price: 6800, hex: '#eb4b4b', svg: make3DRender('s11', 'ak', '#ef4444', '#22c55e', '#eb4b4b') },
    { id: 12, weapon: 'МВК Маска', skin: 'Big Grin', price: 14900, hex: '#fbbf24', svg: make3DRender('s12', 'mask', '#dc2626', '#fbbf24', '#fbbf24') }
];

const CASES = [
    { id: 0, cat: 'free', name: 'Мешочек счастья', price: 0, hex: '#22c55e', svg: make3DRender('c0', 'crate', '#16a34a', '#4ade80', '#22c55e'), items: [1, 2, 3] },
    { id: 1, cat: 'free', name: 'Ящик бомжа', price: 90, hex: '#64748b', svg: make3DRender('c1', 'crate', '#475569', '#94a3b8', '#64748b'), items: [1, 2, 3, 4] },
    { id: 2, cat: 'free', name: 'Бич-пакет', price: 190, hex: '#3b82f6', svg: make3DRender('c2', 'crate', '#2563eb', '#60a5fa', '#3b82f6'), items: [1, 2, 3, 4, 5] },
    { id: 3, cat: 'free', name: 'Заброшенный ящик', price: 350, hex: '#3b82f6', svg: make3DRender('c3', 'crate', '#1d4ed8', '#93c5fd', '#3b82f6'), items: [2, 3, 4, 5, 6] },
    { id: 4, cat: 'weapons', name: 'Арбалеты и Луки', price: 490, hex: '#3b82f6', svg: make3DRender('c4', 'crate', '#1e40af', '#60a5fa', '#3b82f6'), items: [1, 2, 3, 4, 5, 6, 7] },
    { id: 5, cat: 'weapons', name: 'Томпсон', price: 750, hex: '#8847ff', svg: make3DRender('c5', 'crate', '#7c3aed', '#a78bfa', '#8847ff'), items: [2, 3, 4, 5, 8] },
    { id: 6, cat: 'weapons', name: 'MP5A4', price: 1100, hex: '#8847ff', svg: make3DRender('c6', 'crate', '#8b5cf6', '#c4b5fd', '#8847ff'), items: [3, 4, 5, 6, 8, 9] },
    { id: 7, cat: 'weapons', name: 'Полуавтомат (SAR)', price: 1450, hex: '#8847ff', svg: make3DRender('c7', 'crate', '#6d28d9', '#ddd6fe', '#8847ff'), items: [4, 5, 6, 7, 8, 9] },
    { id: 8, cat: 'weapons', name: 'Болтовка', price: 1850, hex: '#d32ce6', svg: make3DRender('c8', 'crate', '#a21caf', '#e879f9', '#d32ce6'), items: [5, 6, 7, 8, 9] },
    { id: 9, cat: 'weapons', name: 'LR-300', price: 2200, hex: '#d32ce6', svg: make3DRender('c9', 'crate', '#c026d3', '#f0abfc', '#d32ce6'), items: [6, 7, 8, 9, 11] },
    { id: 10, cat: 'weapons', name: 'M249', price: 2700, hex: '#eb4b4b', svg: make3DRender('c10', 'crate', '#b91c1c', '#f87171', '#eb4b4b'), items: [6, 7, 8, 9, 11] },
    { id: 11, cat: 'weapons', name: 'AK-47 Кейс', price: 3200, hex: '#eb4b4b', svg: make3DRender('c11', 'crate', '#dc2626', '#fca5a5', '#eb4b4b'), items: [7, 8, 9, 11, 12] },
    { id: 12, cat: 'weapons', name: 'Тяжелый калибр', price: 4500, hex: '#fbbf24', svg: make3DRender('c12', 'crate', '#d97706', '#fbbf24', '#fbbf24'), items: [8, 9, 10, 11, 12] },
    { id: 13, cat: 'sets', name: 'Сет Blackout', price: 1400, hex: '#8847ff', svg: make3DRender('c13', 'crate', '#3f3f46', '#a855f7', '#8847ff'), items: [3, 5, 6, 8, 9] },
    { id: 14, cat: 'sets', name: 'Сет Phantom', price: 1950, hex: '#38bdf8', svg: make3DRender('c14', 'crate', '#0284c7', '#38bdf8', '#38bdf8'), items: [4, 6, 7, 8, 9] },
    { id: 15, cat: 'sets', name: 'Сет Tempered', price: 2500, hex: '#d32ce6', svg: make3DRender('c15', 'crate', '#8b5cf6', '#f472b6', '#d32ce6'), items: [5, 7, 8, 9, 10] },
    { id: 16, cat: 'sets', name: 'Сет Glory', price: 3400, hex: '#fbbf24', svg: make3DRender('c16', 'crate', '#ca8a04', '#fef08a', '#fbbf24'), items: [7, 8, 9, 10, 11] },
    { id: 17, cat: 'sets', name: 'Сет No Mercy', price: 4100, hex: '#eb4b4b', svg: make3DRender('c17', 'crate', '#52525b', '#ef4444', '#eb4b4b'), items: [7, 8, 10, 11, 12] },
    { id: 18, cat: 'sets', name: 'Сет From Hell', price: 4900, hex: '#eb4b4b', svg: make3DRender('c18', 'crate', '#991b1b', '#ef4444', '#eb4b4b'), items: [8, 9, 10, 11, 12] },
    { id: 19, cat: 'excl', name: 'Рейд-набор', price: 3900, hex: '#ff5520', svg: make3DRender('c19', 'crate', '#ea580c', '#fdba74', '#ff5520'), items: [7, 8, 9, 10, 11] },
    { id: 20, cat: 'excl', name: 'Золотая жила', price: 5900, hex: '#fbbf24', svg: make3DRender('c20', 'crate', '#d97706', '#fbbf24', '#fbbf24'), items: [8, 9, 10, 11, 12] },
    { id: 21, cat: 'excl', name: 'Кровавый рейд', price: 7500, hex: '#eb4b4b', svg: make3DRender('c21', 'crate', '#e11d48', '#fda4af', '#eb4b4b'), items: [9, 10, 11, 12] },
    { id: 22, cat: 'excl', name: 'Элитный сейф', price: 9900, hex: '#fbbf24', svg: make3DRender('c22', 'crate', '#f59e0b', '#fef08a', '#fbbf24'), items: [9, 10, 11, 12] },
    { id: 23, cat: 'excl', name: 'Легендарный', price: 14500, hex: '#fbbf24', svg: make3DRender('c23', 'crate', '#b45309', '#fef08a', '#fbbf24'), items: [10, 11, 12] }
];
let balance = Number(localStorage.getItem('rf_bal')) || 11100;
let inventory = JSON.parse(localStorage.getItem('rf_inv')) || [];
let realDropsHistory = JSON.parse(localStorage.getItem('rf_live_history')) || [];
let currentCase = CASES[0], spinning = false, selUpgInv = null, selUpgTarget = null, contractSelected = [];

function saveState() {
    localStorage.setItem('rf_bal', balance);
    localStorage.setItem('rf_inv', JSON.stringify(inventory));
    document.getElementById('balEl').innerText = balance;
    document.getElementById('invCount').innerText = inventory.length;
}
function addBalance(amt) { balance += amt; saveState(); }

function renderRealLive() {
    const box = document.getElementById('liveItems');
    if (!realDropsHistory.length) {
        box.innerHTML = '<div style="color:var(--muted);font-size:12px;padding-left:8px;">История пуста — откройте первый кейс!</div>';
        return;
    }
    box.innerHTML = realDropsHistory.map(function(item) {
        return '<div class="live-item" style="--c:' + item.hex + '"><div style="width:32px;height:26px;">' + item.svg + '</div><span>' + item.skin + '</span></div>';
    }).join('');
}

function addLive(item) {
    realDropsHistory.unshift({ skin: item.skin, hex: item.hex, svg: item.svg });
    if (realDropsHistory.length > 15) realDropsHistory.pop();
    localStorage.setItem('rf_live_history', JSON.stringify(realDropsHistory));
    renderRealLive();
}
function renderCat(title, key) {
    const arr = CASES.filter(function(c) { return c.cat === key; });
    return '<div class="sec-head"><div class="sec-title-wrap"><div class="sec-bar"></div><div class="sec-title">' + title + '</div></div></div>' +
        '<div class="cases-grid">' + arr.map(function(c) {
            const p = c.price === 0 ? 'БЕСПЛАТНО' : '⚙ ' + c.price;
            return '<div class="case-card" style="--c:' + c.hex + '" onclick="openCaseView(' + c.id + ')"><div class="case-svg">' + c.svg + '</div><div class="case-name">' + c.name + '</div><div class="case-btn">' + p + '</div></div>';
        }).join('') + '</div>';
}

function init() {
    saveState(); renderRealLive();
    const g = document.getElementById('casesGrid');
    g.style.display = 'block';
g.innerHTML = '<div style="width:100%;height:220px;margin-bottom:28px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);box-shadow:0 12px 35px rgba(0,0,0,0.5);"><img src="images/banner.png" style="width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block;"></div>' + renderCat('Бесплатные и стартовые кейсы', 'free') + renderCat('Оружейные кейсы', 'weapons') + renderCat('Кейсы сетов', 'sets') + renderCat('Эксклюзивные кейсы', 'excl');
    document.getElementById('battleCaseSelect').innerHTML = CASES.filter(function(c) { return c.price > 0; }).map(function(c) {
        return '<option value="' + c.id + '">' + c.name + ' (⚙ ' + c.price + ')</option>';
    }).join('');
    const p0 = CASES[0].items.map(function(i) { return ALL_ITEMS.find(function(x) { return x.id === i; }); });
    fillTrack('battleTrack1', p0); fillTrack('battleTrack2', p0);
    buildWheel();
}

function openCaseView(id) {
    currentCase = CASES[id];
    document.getElementById('catalogSection').classList.add('hidden');
    document.getElementById('rouletteSection').classList.remove('hidden');
    document.getElementById('activeCaseName').innerText = currentCase.name;
    document.getElementById('activeCasePrice').innerText = currentCase.price === 0 ? 'БЕСПЛАТНО' : '⚙ ' + currentCase.price;
    const drops = currentCase.items.map(function(i) { return ALL_ITEMS.find(function(x) { return x.id === i; }); });
    document.getElementById('caseDropsGrid').innerHTML = drops.map(function(it) {
        return '<div class="item-card" style="--c:' + it.hex + '">' + it.svg + '<div class="card-footer"><div class="card-title">' + it.skin + ' ' + it.weapon + '</div><div class="card-price">' + it.price + ' ⚙</div></div></div>';
    }).join('');
    fillTrack('mainTrack', drops);
}
function backToCatalog() {
    if (spinning) return;
    document.getElementById('rouletteSection').classList.add('hidden');
    document.getElementById('catalogSection').classList.remove('hidden');
}

function fillTrack(trackId, pool, winItem, winIdx) {
    winIdx = winIdx || 35;
    const track = document.getElementById(trackId);
    track.style.transition = 'none'; track.style.transform = 'translateX(0px)';
    let html = '';
    for (let i = 0; i < 45; i++) {
        const it = (winItem && i === winIdx) ? winItem : pool[Math.floor(Math.random() * pool.length)];
        html += '<div class="r-card" style="--c:' + it.hex + '"><div style="width:95px;height:95px;">' + it.svg + '</div><div style="text-align:center;"><div style="font-size:10px;color:var(--muted);">' + it.weapon + '</div><div style="font-size:12px;font-weight:800;">' + it.skin + '</div></div></div>';
    }
    track.innerHTML = html;
}

function pickWeighted(pool) {
    if (typeof isAdmin !== 'undefined' && isAdmin && typeof godMode !== 'undefined' && godMode) {
        return pool.reduce(function(best, cur) { return cur.price > best.price ? cur : best; }, pool[0]);
    }
    const weights = pool.map(function(it) { return 1 / Math.pow(it.price, 0.85); });
    let r = Math.random() * weights.reduce(function(a, b) { return a + b; }, 0);
    for (let i = 0; i < pool.length; i++) { if (r < weights[i]) return pool[i]; r -= weights[i]; }
    return pool[0];
}

function startSpin(fast) {
    if (spinning) return;
    if (balance < currentCase.price) return showNoScrap();
    spinning = true; addBalance(-currentCase.price);
    document.getElementById('btnSpin').disabled = document.getElementById('btnFast').disabled = true;
    const pool = currentCase.items.map(function(i) { return ALL_ITEMS.find(function(x) { return x.id === i; }); });
    const won = pickWeighted(pool), winIdx = 35;
    fillTrack('mainTrack', pool, won, winIdx);
    const track = document.getElementById('mainTrack'), dur = fast ? 1.1 : 5.0;
    const targetX = -(winIdx * 165 + 77 + (Math.random() * 80 - 40));
    let t = setInterval(playTick, fast ? 70 : 140); setTimeout(function() { clearInterval(t); }, dur * 850);
    requestAnimationFrame(function() { track.style.transition = 'transform ' + dur + 's cubic-bezier(0.12, 0.85, 0.18, 1)'; track.style.transform = 'translateX(' + targetX + 'px)'; });
    setTimeout(function() {
        spinning = false; document.getElementById('btnSpin').disabled = document.getElementById('btnFast').disabled = false;
        playWin(); addLive(won); inventory.push(Object.assign({}, won, { uid: Date.now() + Math.random() })); saveState();
        showWinModal([won], 'Ваш выигрыш');
    }, dur * 1000 + 150);
}
const W_SECTORS = '1,3,1,5,1,3,1,10,1,3,1,5,1,20,1,3,1,5,1,3,1,10,1,3,5'.split(',').map(Number);
const W_COLORS = { 1: '#eab308', 3: '#22c55e', 5: '#0ea5e9', 10: '#c026d3', 20: '#ef4444' };
const W_PAYS = { 1: 2, 3: 4, 5: 6, 10: 11, 20: 21 };
let wBets = [], wTime = 10, wSpinning = false, wHistory = '1,3,5,1,10,3,1,20,1,3'.split(',').map(Number);

function buildWheel() {
    const disc = document.getElementById('wDisc');
    if (!disc) return;
    const step = 360 / W_SECTORS.length;
    let grad = [], labels = '';
    W_SECTORS.forEach(function(num, i) {
        const a1 = i * step, a2 = (i + 1) * step;
        grad.push(W_COLORS[num] + ' ' + a1 + 'deg ' + a2 + 'deg');
        labels += '<div class="w-num" style="transform:translateX(-50%) rotate(' + (a1 + step / 2) + 'deg);">' + num + '</div>';
    });
    disc.style.background = 'conic-gradient(' + grad.join(',') + ')';
    disc.innerHTML = labels;
    renderWHistory();
}
function renderWHistory() {
    const box = document.getElementById('wHistory');
    if (box) box.innerHTML = wHistory.slice(0, 12).map(function(n) { return '<div class="w-hist-dot" style="background:' + W_COLORS[n] + '"></div>'; }).join('');
}
function wModBet(m) {
    const inp = document.getElementById('wBetInput');
    let v = Number(inp.value) || 10;
    inp.value = m === 'max' ? balance : Math.max(10, Math.floor(v * m));
}
function placeWheelBet(sector) {
    if (wSpinning) return showNotify('Дождитесь окончания вращения!', 'error');
    const amt = Math.floor(Number(document.getElementById('wBetInput').value) || 0);
    if (amt < 10) return showNotify('Минимальная ставка 10 ⚙', 'error');
    if (balance < amt) return showNoScrap();
    addBalance(-amt);
    wBets.push({ sector: sector, amt: amt });
    document.getElementById('wTotalPot').innerText = wBets.reduce(function(s, b) { return s + b.amt; }, 0) + ' ⚙';
    document.getElementById('wBetsList').innerHTML = wBets.map(function(b) { return '<span style="color:' + W_COLORS[b.sector] + ';font-weight:800;">[' + b.sector + '] ' + b.amt + ' ⚙</span>'; }).join(', ');
    showNotify('Ставка ' + amt + ' ⚙ на x' + W_PAYS[sector] + ' принята!', 'success');
}

function spinWheelRound() {
    wSpinning = true; document.getElementById('wTimerText').innerText = 'КРУТИМ...';
    const winIdx = Math.floor(Math.random() * W_SECTORS.length), winNum = W_SECTORS[winIdx];
    const step = 360 / W_SECTORS.length, targetDeg = 1800 + (360 - (winIdx * step + step / 2));
    const disc = document.getElementById('wDisc');
    let t = setInterval(playTick, 110); setTimeout(function() { clearInterval(t); }, 3800);
    disc.style.transition = 'transform 4.2s cubic-bezier(0.12, 0.85, 0.18, 1)'; disc.style.transform = 'rotate(' + targetDeg + 'deg)';
    setTimeout(function() {
        let wonTotal = 0; wBets.forEach(function(b) { if (b.sector === winNum) wonTotal += b.amt * W_PAYS[winNum]; });
        if (wonTotal > 0) { addBalance(wonTotal); playWin(); showNotify('Выпало [' + winNum + ']! Выигрыш: +' + wonTotal + ' ⚙', 'success'); }
        else if (wBets.length) showNotify('Выпало [' + winNum + ']. Ставка не сыграла.', 'error');
        wHistory.unshift(winNum); renderWHistory(); wBets = [];
        document.getElementById('wBetsList').innerText = 'Ставок нет'; document.getElementById('wTotalPot').innerText = '0 ⚙';
        disc.style.transition = 'none'; disc.style.transform = 'rotate(' + (targetDeg % 360) + 'deg)';
        wSpinning = false; wTime = 10;
    }, 4500);
}
setInterval(function() {
    const view = document.getElementById('view-wheel');
    if (!view || view.classList.contains('hidden') || wSpinning) return;
    wTime--; document.getElementById('wTimerText').innerText = wTime + ' с';
    if (wTime <= 0) spinWheelRound();
}, 1000);

function startBattle() {
    const c = CASES[document.getElementById('battleCaseSelect').value];
    if (spinning) return;
    if (balance < c.price) return showNoScrap();
    spinning = true; addBalance(-c.price);
    document.getElementById('btnBattleStart').disabled = true;
    document.getElementById('p1DropVal').innerText = document.getElementById('p2DropVal').innerText = '...';
    const pool = c.items.map(function(i) { return ALL_ITEMS.find(function(x) { return x.id === i; }); });
    const d1 = pickWeighted(pool), d2 = pickWeighted(pool), winIdx = 35;
    fillTrack('battleTrack1', pool, d1, winIdx); fillTrack('battleTrack2', pool, d2, winIdx);
    const t1 = document.getElementById('battleTrack1'), t2 = document.getElementById('battleTrack2');
    const x1 = -(winIdx * 165 + 77 + (Math.random() * 60 - 30)), x2 = -(winIdx * 165 + 77 + (Math.random() * 60 - 30));
    let t = setInterval(playTick, 140); setTimeout(function() { clearInterval(t); }, 4000);
    requestAnimationFrame(function() { t1.style.transition = t2.style.transition = 'transform 4.5s cubic-bezier(0.12, 0.85, 0.18, 1)'; t1.style.transform = 'translateX(' + x1 + 'px)'; t2.style.transform = 'translateX(' + x2 + 'px)'; });
    setTimeout(function() {
        spinning = false; document.getElementById('btnBattleStart').disabled = false;
        document.getElementById('p1DropVal').innerText = '⚙ ' + d1.price; document.getElementById('p2DropVal').innerText = '⚙ ' + d2.price;
        addLive(d1); addLive(d2);
        if (d1.price >= d2.price) { playWin(); inventory.push(Object.assign({}, d1, { uid: Date.now() + 1 }), Object.assign({}, d2, { uid: Date.now() + 2 })); saveState(); showWinModal([d1, d2], 'ПОБЕДА В БАТТЛЕ! Вы забрали оба дропа'); }
        else showNotify('Бот победил! (' + d2.price + ' против ваших ' + d1.price + ')', 'error');
    }, 4700);
}
function renderUpgrade() {
    const srcItem = (selUpgInv !== null && inventory[selUpgInv]) ? inventory[selUpgInv] : null;
    const minPrice = srcItem ? srcItem.price : 0;
    if (srcItem && selUpgTarget && selUpgTarget.price <= minPrice) { selUpgTarget = null; document.getElementById('upgTargetBox').innerHTML = '<span class="upg-placeholder">Выберите цель дороже ⚙ ' + minPrice + '</span>'; }
    document.getElementById('upgInvList').innerHTML = inventory.length ? inventory.map(function(it, idx) {
        return '<div class="item-card ' + (selUpgInv === idx ? 'selected' : '') + '" style="--c:' + it.hex + '; cursor:pointer;" onclick="selectUpgInv(' + idx + ')">' + it.svg + '<div class="card-footer"><div class="card-title">' + it.skin + '</div><div class="card-price">' + it.price + ' ⚙</div></div></div>';
    }).join('') : '<div style="color:var(--muted);font-size:12px;">Инвентарь пуст</div>';
    document.getElementById('upgTargetsList').innerHTML = ALL_ITEMS.map(function(it) {
        const dis = srcItem && it.price <= minPrice, isSel = !dis && selUpgTarget && selUpgTarget.id === it.id;
        return '<div class="item-card ' + (isSel ? 'selected' : '') + '" style="--c:' + it.hex + '; ' + (dis ? 'opacity:0.25;pointer-events:none;filter:grayscale(1);' : 'cursor:pointer;') + '" ' + (dis ? '' : 'onclick="selectUpgTarget(' + it.id + ')"') + '>' + it.svg + '<div class="card-footer"><div class="card-title">' + it.skin + '</div><div class="card-price">' + it.price + ' ⚙</div></div></div>';
    }).join('');
    calcUpgrade();
}
function selectUpgInv(idx) { selUpgInv = idx; const it = inventory[idx]; document.getElementById('upgSourceBox').innerHTML = '<div style="width:130px;height:110px;margin:0 auto;">' + it.svg + '</div><div style="font-size:12px;font-weight:800;">' + it.skin + ' (⚙ ' + it.price + ')</div>'; renderUpgrade(); }
function selectUpgTarget(id) { selUpgTarget = ALL_ITEMS.find(function(x) { return x.id === id; }); document.getElementById('upgTargetBox').innerHTML = '<div style="width:130px;height:110px;margin:0 auto;">' + selUpgTarget.svg + '</div><div style="font-size:12px;font-weight:800;">' + selUpgTarget.skin + ' (⚙ ' + selUpgTarget.price + ')</div>'; renderUpgrade(); }
function setMult(mult, btnEl) {
    if (selUpgInv === null || !inventory[selUpgInv]) return showNotify('Сначала выберите ваш скин!', 'error');
    document.querySelectorAll('.mult-btn').forEach(function(b) { b.classList.remove('active'); }); if (btnEl) btnEl.classList.add('active');
    const srcPrice = inventory[selUpgInv].price, desired = srcPrice * mult; let best = null, minDiff = 999999;
    ALL_ITEMS.forEach(function(it) { if (it.price > srcPrice && Math.abs(it.price - desired) < minDiff) { minDiff = Math.abs(it.price - desired); best = it; } });
    if (best) selectUpgTarget(best.id); else showNotify('Нет цели дороже этого предмета', 'error');
}
function calcUpgrade() {
    const el = document.getElementById('upgChance'), c = document.getElementById('upgCircle');
    if (selUpgInv === null || !selUpgTarget || !inventory[selUpgInv] || selUpgTarget.price <= inventory[selUpgInv].price) { el.innerText = '0%'; c.style.setProperty('--deg', '0deg'); return; }
    const ch = Math.min(85, Math.max(5, Math.floor((inventory[selUpgInv].price / selUpgTarget.price) * 85)));
    el.innerText = ch + '%'; c.style.setProperty('--deg', (ch * 3.6) + 'deg');
}
function runUpgrade() {
    if (spinning) return;
    if (selUpgInv === null || !selUpgTarget || selUpgTarget.price <= inventory[selUpgInv].price) return showNotify('Выберите корректные скины!', 'error');
    spinning = true; document.getElementById('btnUpgrade').disabled = true;
    const ch = Math.min(85, Math.max(5, Math.floor((inventory[selUpgInv].price / selUpgTarget.price) * 85)));
    const roll = Math.random() * 100, win = (isAdmin && godMode) ? true : (roll <= ch);
    const orbit = document.getElementById('upgOrbit'), stop = win ? (roll * 3.6) : (ch * 3.6 + 15 + Math.random() * (330 - ch * 3.6));
    let t = setInterval(playTick, 110); setTimeout(function() { clearInterval(t); }, 2600);
    orbit.style.transition = 'transform 3s cubic-bezier(0.12, 0.85, 0.18, 1)'; orbit.style.transform = 'rotate(' + (1080 + stop) + 'deg)';
    setTimeout(function() {
        spinning = false; document.getElementById('btnUpgrade').disabled = false;
        inventory.splice(selUpgInv, 1); selUpgInv = null; document.getElementById('upgSourceBox').innerHTML = '<span class="upg-placeholder">Выберите ваш скин снизу</span>';
        if (win) { playWin(); addLive(selUpgTarget); inventory.push(Object.assign({}, selUpgTarget, { uid: Date.now() })); saveState(); showWinModal([selUpgTarget], 'УСПЕШНЫЙ АПГРЕЙД!'); }
        else { saveState(); showNotify('Неудача! Скин сгорел.', 'error'); }
        orbit.style.transition = 'none'; orbit.style.transform = 'rotate(0deg)'; renderUpgrade();
    }, 3150);
}
function renderContracts() {
    let slotsHtml = '';
    for (let i = 0; i < 10; i++) {
        const invIdx = contractSelected[i];
        if (invIdx !== undefined && inventory[invIdx]) {
            const it = inventory[invIdx];
            slotsHtml += '<div class="c-slot filled" style="--c:' + it.hex + '" onclick="toggleContractItem(' + invIdx + ')"><div style="width:85px;height:85px;">' + it.svg + '</div><div style="font-size:11px;font-weight:800;">' + it.skin + ' (' + it.price + ' ⚙)</div></div>';
        } else slotsHtml += '<div class="c-slot"><div class="c-ghost">🔫</div></div>';
    }
    document.getElementById('contractSlots').innerHTML = slotsHtml;
    const count = contractSelected.length, sum = contractSelected.reduce(function(s, idx) { return s + (inventory[idx] ? inventory[idx].price : 0); }, 0);
    document.getElementById('contractSumText').innerText = sum + ' ⚙ (' + count + '/10)';
    document.getElementById('contractBarFill').style.width = (count * 10) + '%';
    document.getElementById('btnCreateContract').disabled = count < 3;
    document.getElementById('contractInvGrid').innerHTML = inventory.length ? inventory.map(function(it, idx) {
        const inUse = contractSelected.indexOf(idx) !== -1;
        return '<div class="item-card ' + (inUse ? 'selected' : '') + '" style="--c:' + it.hex + '; cursor:pointer; ' + (inUse ? 'opacity:0.45;' : '') + '" onclick="toggleContractItem(' + idx + ')">' + it.svg + '<div class="card-footer"><div class="card-title">' + it.skin + '</div><div class="card-price">' + it.price + ' ⚙</div></div></div>';
    }).join('') : '<div style="grid-column:1/-1;text-align:center;color:var(--muted);padding:30px;">Инвентарь пуст</div>';
}
function toggleContractItem(invIdx) {
    const pos = contractSelected.indexOf(invIdx);
    if (pos !== -1) contractSelected.splice(pos, 1);
    else { if (contractSelected.length >= 10) return showNotify('Максимум 10 предметов!', 'error'); contractSelected.push(invIdx); }
    renderContracts();
}
function executeContract() {
    if (contractSelected.length < 3) return showNotify('Добавьте минимум 3 предмета!', 'error');
    const sum = contractSelected.reduce(function(s, idx) { return s + inventory[idx].price; }, 0);
    const mult = (isAdmin && godMode) ? 1.8 : (0.75 + Math.random() * 1.15), targetVal = sum * mult;
    let reward = ALL_ITEMS[0], minDiff = 999999;
    ALL_ITEMS.forEach(function(it) { const d = Math.abs(it.price - targetVal); if (d < minDiff) { minDiff = d; reward = it; } });
    contractSelected.sort(function(a, b) { return b - a; }).forEach(function(idx) { inventory.splice(idx, 1); });
    contractSelected = []; playWin(); addLive(reward); inventory.push(Object.assign({}, reward, { uid: Date.now() })); saveState(); renderContracts(); showWinModal([reward], 'КОНТРАКТ ВЫПОЛНЕН!');
}
function renderInv() {
    const grid = document.getElementById('invGrid');
    grid.innerHTML = inventory.length ? inventory.map(function(it, idx) {
        return '<div class="item-card" style="--c:' + it.hex + '">' + it.svg + '<div class="card-footer"><div class="card-title">' + it.skin + ' ' + it.weapon + '</div><div class="card-price">' + it.price + ' ⚙</div></div><button class="btn-sec" style="width:100%;padding:7px;font-size:11px;color:var(--gold);margin-top:8px;" onclick="sellItem(' + idx + ')">Продать</button></div>';
    }).join('') : '<div style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px;">Инвентарь пуст</div>';
}
function sellItem(idx) { addBalance(inventory[idx].price); inventory.splice(idx, 1); saveState(); renderInv(); }
function sellAll() { if (!inventory.length) return; addBalance(inventory.reduce(function(s, it) { return s + it.price; }, 0)); inventory = []; saveState(); renderInv(); }
function showWinModal(items, title) {
    const total = items.reduce(function(s, x) { return s + x.price; }, 0);
    document.getElementById('winTitle').innerText = title;
    document.getElementById('winImg').innerHTML = items.map(function(x) { return '<div style="display:inline-block;width:110px;height:110px;">' + x.svg + '</div>'; }).join('');
    document.getElementById('winWeapon').innerText = items.map(function(x) { return x.weapon; }).join(' + ');
    document.getElementById('winSkin').innerText = items.map(function(x) { return x.skin; }).join(' + ');
    const btn = document.getElementById('winSellBtn'); btn.innerText = 'Продать за ⚙ ' + total;
    btn.onclick = function() { inventory.splice(-items.length, items.length); addBalance(total); closeWinModal(); };
    document.getElementById('winModal').style.display = 'flex';
}
function closeWinModal() { document.getElementById('winModal').style.display = 'none'; }
function openPromo() { document.getElementById('promoModal').style.display = 'flex'; }
function applyPromo() {
    if (document.getElementById('promoInput').value.trim().toUpperCase() === 'RUST2026') {
        if (localStorage.getItem('rf_promo')) return showNotify('Промокод уже активирован!', 'error');
        localStorage.setItem('rf_promo', '1'); addBalance(2500); document.getElementById('promoModal').style.display = 'none'; playWin(); showNotify('+2500 скрапа начислено!', 'success');
    } else showNotify('Неверный код! Попробуйте RUST2026', 'error');
}
function switchTab(tab) {
    ['cases', 'wheel', 'battles', 'upgrade', 'contracts', 'inv'].forEach(function(t) {
        document.getElementById('view-' + t).classList.toggle('hidden', t !== tab);
        document.getElementById('nav-' + t).classList.toggle('active', t === tab);
    });
    if (tab === 'inv') renderInv(); if (tab === 'upgrade') renderUpgrade(); if (tab === 'contracts') { contractSelected = []; renderContracts(); }
}
const toastBox = document.createElement('div'); toastBox.className = 'toast-box'; document.body.appendChild(toastBox);
function showNotify(text, type) {
    const colors = { error: '#ef4444', success: '#22c55e', info: '#ff5520' };
    const el = document.createElement('div'); el.className = 'toast'; el.style.setProperty('--t-color', colors[type] || colors.info);
    el.innerHTML = '<span>' + text + '</span>'; toastBox.appendChild(el); setTimeout(function() { el.remove(); }, 3200);
}
const noScrapModal = document.createElement('div'); noScrapModal.className = 'modal';
noScrapModal.innerHTML = '<div class="modal-card"><div style="font-size:36px;">⚙</div><div style="font-size:18px;font-weight:900;margin-top:8px;">Недостаточно скрапа</div><div style="display:flex;gap:10px;margin-top:20px;"><button class="btn-sec" style="flex:1;" onclick="noScrapModal.style.display=\'none\'">Закрыть</button><button class="btn-main" style="flex:1;padding:12px;" onclick="addBalance(2500);noScrapModal.style.display=\'none\';showNotify(\'+2500 ⚙\',\'success\');">+2500 ⚙</button></div></div>';
document.body.appendChild(noScrapModal);
function showNoScrap() { noScrapModal.style.display = 'flex'; }

const ADMIN_PASS = 'RUSTADMIN';
let isAdmin = localStorage.getItem('rf_is_admin') === '1', godMode = false;
let guestId = localStorage.getItem('rf_guest_id') || Math.floor(1000 + Math.random() * 9000);
localStorage.setItem('rf_guest_id', guestId);
let userNick = localStorage.getItem('rf_nick') || ('Гость #' + guestId);
const profBtn = document.createElement('div'); profBtn.className = 'profile-pill'; profBtn.onclick = openProfileModal;
document.querySelector('.controls').appendChild(profBtn);
const profileModal = document.createElement('div'); profileModal.className = 'modal'; document.body.appendChild(profileModal);
function updateProfileUI() {
    const depBtn = document.querySelector('.btn-dep'); if (depBtn) depBtn.style.display = isAdmin ? 'inline-block' : 'none';
    profBtn.innerHTML = isAdmin ? ('👑 <b style="font-size:12px;">' + userNick + '</b> <span class="role-badge role-admin">ADMIN</span>') : ('👤 <b style="font-size:12px;">' + userNick + '</b> <span class="role-badge role-guest">ГОСТЬ</span>');
}
function openProfileModal() {
    const opts = ALL_ITEMS.map(function(x) { return '<option value="s' + x.id + '">Скин: ' + x.skin + '</option>'; }).join('') +
        CASES.map(function(c) { return '<option value="c' + c.id + '">Кейс: ' + c.name + '</option>'; }).join('');
    const adminHtml = isAdmin ? (
        '<div class="admin-panel"><div style="font-size:12px;font-weight:900;color:#f87171;">👑 АДМИН-ПАНЕЛЬ</div>' +
        '<div class="admin-grid">' +
            '<button class="btn-sec" style="padding:8px;font-size:11px;color:#4ade80;" onclick="addBalance(10000);showNotify(\'+10000 ⚙\',\'success\');">+10 000 ⚙</button>' +
            '<button class="btn-sec" style="padding:8px;font-size:11px;color:#fbbf24;" onclick="giveTopSkin()">Выдать топ-скин</button>' +
            '<button class="btn-sec" style="padding:8px;font-size:11px;" onclick="godMode=!godMode;openProfileModal();">Удача 100%: ' + (godMode ? 'ВКЛ' : 'ВЫКЛ') + '</button>' +
            '<button class="btn-sec" style="padding:8px;font-size:11px;color:#f87171;" onclick="adminLogout()">Выйти</button>' +
        '</div>' +
        '<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">' +
            '<div style="font-size:11px;color:var(--muted);margin-bottom:6px;">Заменить картинку на свою (PNG с ПК):</div>' +
            '<select id="admSkinSel" class="select-box" style="width:100%;padding:7px;font-size:11px;margin-bottom:6px;">' + opts + '</select>' +
            '<input type="file" accept="image/*" style="font-size:11px;color:#fff;width:100%;" onchange="uploadCustomImg(this)">' +
        '</div></div>'
    ) : ('<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);display:flex;gap:8px;"><input type="password" id="adminPassInput" class="promo-input" style="margin:0;padding:8px;font-size:12px;" placeholder="Пароль админа..."><button class="btn-main" style="padding:8px 14px;font-size:12px;" onclick="tryAdminLogin()">Войти</button></div>');
    profileModal.innerHTML = '<div class="modal-card"><div style="font-size:36px;">' + (isAdmin ? '👑' : '👤') + '</div><div style="font-size:18px;font-weight:900;margin:6px 0;">' + userNick + ' <span class="role-badge ' + (isAdmin ? 'role-admin' : 'role-guest') + '">' + (isAdmin ? 'ADMIN' : 'ГОСТЬ') + '</span></div><div style="display:flex;gap:8px;margin-top:12px;"><input type="text" id="nickInput" class="promo-input" style="margin:0;padding:8px;font-size:12px;" value="' + userNick + '"><button class="btn-sec" style="padding:8px 14px;font-size:12px;" onclick="saveNick()">Сменить ник</button></div>' + adminHtml + '<button class="btn-sec" style="width:100%;margin-top:14px;padding:10px;" onclick="profileModal.style.display=\'none\'">Закрыть</button></div>';
    profileModal.style.display = 'flex';
}
function uploadCustomImg(inp) {
    const file = inp.files[0], key = document.getElementById('admSkinSel').value;
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        customSkins[key] = e.target.result;
        localStorage.setItem('rf_custom_imgs', JSON.stringify(customSkins));
        showNotify('Картинка обновлена! Обновите страницу (F5)', 'success');
    };
    reader.readAsDataURL(file);
}
function saveNick() { const v = document.getElementById('nickInput').value.trim(); if (!v) return; userNick = v; localStorage.setItem('rf_nick', v); updateProfileUI(); openProfileModal(); }
function tryAdminLogin() {
    if (document.getElementById('adminPassInput').value.trim() === ADMIN_PASS) { isAdmin = true; localStorage.setItem('rf_is_admin', '1'); userNick = 'Owner'; localStorage.setItem('rf_nick', userNick); updateProfileUI(); openProfileModal(); playWin(); showNotify('Режим Администратора!', 'success'); }
    else showNotify('Неверный пароль!', 'error');
}
function adminLogout() { isAdmin = godMode = false; localStorage.removeItem('rf_is_admin'); userNick = 'Гость #' + guestId; localStorage.setItem('rf_nick', userNick); updateProfileUI(); openProfileModal(); }
function giveTopSkin() { const t = ALL_ITEMS[ALL_ITEMS.length - 1]; inventory.push(Object.assign({}, t, { uid: Date.now() })); saveState(); addLive(t); openProfileModal(); showNotify('Выдан: ' + t.skin, 'success'); }

localStorage.removeItem('rf_live_history');
realDropsHistory = [];
init(); updateProfileUI();
// ПОДМЕНА СТАРЫХ КАРТИНОК В ИНВЕНТАРЕ НА АКТУАЛЬНЫЕ ИЗ ALL_ITEMS
inventory = inventory.map(function(item) {
    const fresh = ALL_ITEMS.find(function(x) { return x.id === item.id; });
    return fresh ? Object.assign({}, item, { svg: fresh.svg }) : item;
});
saveState();
if (!document.getElementById('view-inv').classList.contains('hidden')) renderInv();
