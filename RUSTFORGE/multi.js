(function() {
    // ВОССТАНОВЛЕНИЕ БАЗЫ СКИНОВ, ЕСЛИ FIX.JS НЕ СРАБОТАЛ
    if (typeof ALL_ITEMS !== 'undefined' && ALL_ITEMS.length <= 12) {
        const BACKUP_IMGS = [
            'images (1).jpg', 'images (2).jpg', 'Без названия.jpg', 'images (3).jpg',
            'images (4).jpg', 'images (5).jpg', 'images (6).jpg', 'images (7).jpg',
            'images (8).jpg', 'images (9).jpg', 'images.jpg', 'images (10).jpg'
        ];
        ALL_ITEMS.forEach(function(it, idx) {
            it.svg = '<img class="skin-render" src="images/' + (BACKUP_IMGS[idx] || 'images.jpg') + '">';
        });
        if (typeof init === 'function') init();
    }

    let openMultiplier = 1;

    const multPanel = document.createElement('div');
    multPanel.id = 'caseMultPanel';
    multPanel.style.cssText = 'display:flex;justify-content:center;gap:6px;margin-top:18px;flex-wrap:wrap;';
    let html = '';
    for (let m = 1; m <= 10; m++) {
        html += '<button class="mult-btn ' + (m === 1 ? 'active' : '') + '" data-m="' + m + '" onclick="setCaseMult(' + m + ', this)">' + m + 'x</button>';
    }
    multPanel.innerHTML = html;

    const spinBtns = document.querySelector('#rouletteSection .spin-btns');
    if (spinBtns) spinBtns.parentNode.insertBefore(multPanel, spinBtns);

    window.setCaseMult = function(m, btn) {
        if (spinning) return;
        openMultiplier = m;
        document.querySelectorAll('#caseMultPanel .mult-btn').forEach(function(b) { b.classList.remove('active'); });
        if (btn) btn.classList.add('active');
        updateSpinBtn();
    };

    function updateSpinBtn() {
        const btn = document.getElementById('btnSpin');
        if (!btn || !currentCase) return;
        const tot = currentCase.price * openMultiplier;
        btn.innerText = tot === 0 ? ('Открыть (' + openMultiplier + ' шт.) БЕСПЛАТНО') : ('Открыть ' + openMultiplier + 'x за ⚙ ' + tot);
    }

    const oldOpen = window.openCaseView;
    window.openCaseView = function(id) {
        oldOpen(id);
        openMultiplier = 1;
        document.querySelectorAll('#caseMultPanel .mult-btn').forEach(function(b) { b.classList.toggle('active', Number(b.dataset.m) === 1); });
        updateSpinBtn();
    };

    window.startSpin = function(fast) {
        if (spinning) return;
        const cost = currentCase.price * openMultiplier;
        if (balance < cost) return showNoScrap();
        spinning = true; addBalance(-cost);
        document.getElementById('btnSpin').disabled = document.getElementById('btnFast').disabled = true;

        const pool = currentCase.items.map(function(i) { return ALL_ITEMS.find(function(x) { return x.id === i; }); });
        const wonList = [];
        for (let k = 0; k < openMultiplier; k++) wonList.push(pickWeighted(pool));

        const best = wonList.reduce(function(b, c) { return c.price > b.price ? c : b; }, wonList[0]);
        const winIdx = 35;
        fillTrack('mainTrack', pool, best, winIdx);
        const track = document.getElementById('mainTrack'), dur = fast ? 1.1 : 4.8;
        const targetX = -(winIdx * 165 + 77 + (Math.random() * 80 - 40));

startSmartTicks('mainTrack', dur);

        requestAnimationFrame(function() {
            track.style.transition = 'transform ' + dur + 's cubic-bezier(0.12, 0.85, 0.18, 1)';
            track.style.transform = 'translateX(' + targetX + 'px)';
        });

        setTimeout(function() {
            spinning = false;
            document.getElementById('btnSpin').disabled = document.getElementById('btnFast').disabled = false;
            playWin();
            wonList.forEach(function(it) {
                addLive(it);
                inventory.push(Object.assign({}, it, { uid: Date.now() + Math.random() }));
            });
            saveState();
            showWinModal(wonList, openMultiplier > 1 ? ('Ваш дроп (' + openMultiplier + ' кейсов)') : 'Ваш выигрыш');
        }, dur * 1000 + 150);
    };
})();
