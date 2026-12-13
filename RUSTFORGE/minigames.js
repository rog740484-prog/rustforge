(function() {
    if (document.getElementById('miniGamesBtn')) return;

    const btn = document.createElement('button');
    btn.id = 'miniGamesBtn';
    btn.className = 'btn-main';
    btn.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:9998;padding:12px 18px;border-radius:14px;font-size:13px;font-weight:900;box-shadow:0 10px 30px rgba(255,85,32,0.5);';
    btn.innerText = '🎮 МИНИ-ИГРЫ';
    document.body.appendChild(btn);

    const box = document.createElement('div');
    box.id = 'miniGamesBox';
    box.style.cssText = 'display:none;position:fixed;bottom:76px;right:20px;width:360px;max-width:92vw;background:#131822;border:1px solid rgba(255,85,32,0.45);border-radius:18px;box-shadow:0 20px 50px rgba(0,0,0,0.85);z-index:9999;overflow:hidden;color:#fff;';

    const tabsRow = document.createElement('div');
    tabsRow.style.cssText = 'display:flex;background:#0d111a;border-bottom:1px solid rgba(255,255,255,0.08);';

    const tCrash = document.createElement('button');
    tCrash.style.cssText = 'flex:1;padding:12px;background:none;border:none;color:var(--orange);font-weight:800;font-size:12px;cursor:pointer;border-bottom:2px solid var(--orange);';
    tCrash.innerText = '🚀 КРАШ (ВЕРТОЛЁТ)';

    const tMines = document.createElement('button');
    tMines.style.cssText = 'flex:1;padding:12px;background:none;border:none;color:#94a3b8;font-weight:800;font-size:12px;cursor:pointer;';
    tMines.innerText = '💣 САПЁР C4';

    tabsRow.appendChild(tCrash);
    tabsRow.appendChild(tMines);
    box.appendChild(tabsRow);

    // === ПАНЕЛЬ 1: КРАШ ===
    const pCrash = document.createElement('div');
    pCrash.style.cssText = 'padding:18px;text-align:center;';

    const screen = document.createElement('div');
    screen.style.cssText = 'background:#0a0d14;border-radius:12px;padding:20px 10px;border:1px solid rgba(255,255,255,0.06);margin-bottom:14px;';

    const heli = document.createElement('div');
    heli.style.fontSize = '34px';
    heli.innerText = '🚁';

    const multEl = document.createElement('div');
    multEl.style.cssText = 'font-size:36px;font-weight:900;color:#fff;margin-top:4px;';
    multEl.innerText = '1.00x';

    const statusEl = document.createElement('div');
    statusEl.style.cssText = 'font-size:11px;color:#64748b;margin-top:4px;';
    statusEl.innerText = 'Успей забрать скрап до взрыва!';

    screen.appendChild(heli);
    screen.appendChild(multEl);
    screen.appendChild(statusEl);
    pCrash.appendChild(screen);

    const ctrlRow = document.createElement('div');
    ctrlRow.style.cssText = 'display:flex;gap:8px;';

    const betInp = document.createElement('input');
    betInp.type = 'number';
    betInp.value = '200';
    betInp.min = '10';
    betInp.style.cssText = 'width:100px;padding:10px;border-radius:8px;background:#0a0d14;border:1px solid rgba(255,255,255,0.15);color:#fff;font-weight:800;';

    const cBtn = document.createElement('button');
    cBtn.className = 'btn-main';
    cBtn.style.cssText = 'flex:1;padding:10px;font-size:12px;';
    cBtn.innerText = 'Взлёт (200 ⚙)';

    ctrlRow.appendChild(betInp);
    ctrlRow.appendChild(cBtn);
    pCrash.appendChild(ctrlRow);
    box.appendChild(pCrash);

    // === ПАНЕЛЬ 2: САПЁР ===
    const pMines = document.createElement('div');
    pMines.style.cssText = 'display:none;padding:16px;';

    const mTop = document.createElement('div');
    mTop.style.cssText = 'display:flex;gap:6px;margin-bottom:10px;';

    const mBetInp = document.createElement('input');
    mBetInp.type = 'number';
    mBetInp.value = '200';
    mBetInp.min = '10';
    mBetInp.style.cssText = 'width:80px;padding:8px;border-radius:8px;background:#0a0d14;border:1px solid rgba(255,255,255,0.15);color:#fff;font-size:12px;';

    const mSel = document.createElement('select');
    mSel.style.cssText = 'flex:1;padding:8px;border-radius:8px;background:#0a0d14;border:1px solid rgba(255,255,255,0.15);color:#fff;font-size:12px;';
    const opts = new Array(3, 5, 10, 15);
    opts.forEach(function(num) {
        const o = document.createElement('option');
        o.value = num;
        o.innerText = num + ' мин C4';
        if (num === 5) o.selected = true;
        mSel.appendChild(o);
    });

    const mBtn = document.createElement('button');
    mBtn.className = 'btn-main';
    mBtn.style.cssText = 'padding:8px 14px;font-size:12px;';
    mBtn.innerText = 'Играть';

    mTop.appendChild(mBetInp);
    mTop.appendChild(mSel);
    mTop.appendChild(mBtn);
    pMines.appendChild(mTop);

    const mGrid = document.createElement('div');
    mGrid.style.cssText = 'display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:8px;';
    pMines.appendChild(mGrid);

    const mInfo = document.createElement('div');
    mInfo.style.cssText = 'text-align:center;font-size:11px;color:#94a3b8;';
    mInfo.innerText = 'Открывай ячейки со скрапом, не попади на C4!';
    pMines.appendChild(mInfo);
    box.appendChild(pMines);

    document.body.appendChild(box);

    btn.onclick = function() {
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
    };

    tCrash.onclick = function() {
        tCrash.style.color = 'var(--orange)'; tCrash.style.borderBottom = '2px solid var(--orange)';
        tMines.style.color = '#94a3b8'; tMines.style.borderBottom = 'none';
        pCrash.style.display = 'block'; pMines.style.display = 'none';
    };

    tMines.onclick = function() {
        tMines.style.color = 'var(--orange)'; tMines.style.borderBottom = '2px solid var(--orange)';
        tCrash.style.color = '#94a3b8'; tCrash.style.borderBottom = 'none';
        pMines.style.display = 'block'; pCrash.style.display = 'none';
    };

    // Логика Краша
    let flying = false, mult = 1.0, crashAt = 1.0, stake = 0, timer = null;
    betInp.oninput = function() { if (!flying) cBtn.innerText = 'Взлёт (' + (Number(this.value) || 0) + ' ⚙)'; };

    cBtn.onclick = function() {
        if (!flying) {
            stake = Number(betInp.value);
            if (!stake || stake < 10 || balance < stake) { showNoScrap(); return; }
            balance -= stake; saveState();
            flying = true; mult = 1.0;
            const r = Math.random();
            crashAt = r < 0.35 ? (1 + Math.random() * 0.45) : (r < 0.85 ? (1.45 + Math.random() * 1.8) : (3.25 + Math.random() * 8));
            multEl.style.color = '#4ade80';
            statusEl.innerText = 'Чинук набирает высоту...';

            timer = setInterval(function() {
                mult += 0.02 + (mult * 0.015);
                multEl.innerText = mult.toFixed(2) + 'x';
                cBtn.innerText = 'Забрать ' + Math.round(stake * mult) + ' ⚙';
                if (mult >= crashAt) {
                    clearInterval(timer);
                    flying = false;
                    multEl.style.color = '#ef4444';
                    statusEl.innerText = '💥 ВЗРЫВ на ' + mult.toFixed(2) + 'x!';
                    cBtn.innerText = 'Взлёт (' + stake + ' ⚙)';
                }
            }, 80);
        } else {
            clearInterval(timer);
            flying = false;
            const win = Math.round(stake * mult);
            addBalance(win);
            multEl.style.color = '#fbbf24';
            statusEl.innerText = '✅ Забрал ' + win + ' ⚙ на ' + mult.toFixed(2) + 'x!';
            cBtn.innerText = 'Взлёт (' + stake + ' ⚙)';
            showNotify('Выигрыш в Краше: +' + win + ' ⚙!', 'success');
        }
    };

    // Логика Сапёра
    let mActive = false, mStake = 0, mBombs = new Array(25), mOpened = 0, mMult = 1.0;

    mBtn.onclick = function() {
        if (mActive && mOpened > 0) {
            const win = Math.round(mStake * mMult);
            addBalance(win);
            mActive = false;
            mBtn.innerText = 'Играть';
            mInfo.innerText = '💰 Забрали: ' + win + ' ⚙ (' + mMult.toFixed(2) + 'x)';
            showNotify('Победа в Сапёре: +' + win + ' ⚙!', 'success');
            return;
        }
        mStake = Number(mBetInp.value);
        const count = Number(mSel.value);
        if (!mStake || mStake < 10 || balance < mStake) { showNoScrap(); return; }

        balance -= mStake; saveState();
        mActive = true; mOpened = 0; mMult = 1.0;
        mBombs.fill(0);
        let placed = 0;
        while (placed < count) {
            const idx = Math.floor(Math.random() * 25);
            if (!mBombs[idx]) { mBombs[idx] = 1; placed++; }
        }

        mBtn.innerText = 'Забрать';
        mInfo.innerText = 'Ищем скрап... Осторожно, C4!';
        mGrid.innerHTML = '';

        for (let i = 0; i < 25; i++) {
            const cell = document.createElement('button');
            cell.style.cssText = 'height:42px;border-radius:8px;background:#1b2230;border:1px solid rgba(255,255,255,0.08);color:#fff;font-size:16px;cursor:pointer;';
            cell.innerText = '?';
            cell.onclick = function() {
                if (!mActive || this.dataset.open) return;
                this.dataset.open = '1';
                if (mBombs[i] === 1) {
                    this.style.background = '#7f1d1d';
                    this.innerText = '💣';
                    mActive = false;
                    mBtn.innerText = 'Играть';
                    mInfo.innerText = '💥 Подорвался на C4! Ставка сгорела.';
                } else {
                    this.style.background = '#14532d';
                    this.innerText = '⚙';
                    mOpened++;
                    mMult += (count / (25 - mOpened)) * 0.85;
                    const curWin = Math.round(mStake * mMult);
                    mBtn.innerText = 'Забрать ' + curWin;
                    mInfo.innerText = 'Множитель: ' + mMult.toFixed(2) + 'x (' + curWin + ' ⚙)';
                }
            };
            mGrid.appendChild(cell);
        }
    };
    // Возвращаем PNG-картинки кейсам
    const exactList = '0,1,2,3,4,5,6,7,8,9,11,12,14,20,23'.split(',').map(Number);
    CASES.forEach(function(c) {
        if (!customSkins['c' + c.id]) {
            let file = 'case_' + c.id + '.png';
            if (exactList.indexOf(c.id) === -1) {
                file = c.cat === 'weapons' ? 'case_7.png' : (c.cat === 'sets' ? 'case_14.png' : 'case_20.png');
            }
            const img = document.createElement('img');
            img.className = 'skin-render';
            img.src = 'images/' + file;
            c.svg = img.outerHTML;
        }
    });
    init();
    // Фикс бесконечных +2500 (ограничение 1 раз в 5 минут)
    window.showNoScrap = function() {
        const lastBonus = Number(localStorage.getItem('rf_last_rescue')) || 0;
        const left = (15 * 60 * 1000) - (Date.now() - lastBonus);
        const canClaim = left <= 0;
        const btnText = canClaim ? 'Бонус +1000 ⚙' : 'Ждать ' + Math.ceil(left / 60000) + ' мин.';

        noScrapModal.innerHTML = '';
        const card = document.createElement('div');
        card.className = 'modal-card';

        const icon = document.createElement('div');
        icon.style.fontSize = '36px';
        icon.innerText = '⚙';

        const title = document.createElement('div');
        title.style.cssText = 'font-size:18px;font-weight:900;margin-top:8px;';
        title.innerText = 'Недостаточно скрапа';

        const sub = document.createElement('div');
        sub.style.cssText = 'font-size:12px;color:var(--muted);margin-top:6px;';
        sub.innerText = 'Откройте бесплатный кейс или продайте скины в инвентаре';

        const row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:10px;margin-top:20px;';

        const closeB = document.createElement('button');
        closeB.className = 'btn-sec';
        closeB.style.flex = '1';
        closeB.innerText = 'Закрыть';
        closeB.onclick = function() { noScrapModal.style.display = 'none'; };

        const rBtn = document.createElement('button');
        rBtn.className = 'btn-main';
        rBtn.style.cssText = 'flex:1;padding:12px;' + (canClaim ? '' : 'opacity:0.4;cursor:not-allowed;');
        rBtn.innerText = btnText;

        if (canClaim) {
            rBtn.onclick = function() {
                localStorage.setItem('rf_last_rescue', Date.now());
                addBalance(1000);
                noScrapModal.style.display = 'none';
                showNotify('Получен бонус +1000 ⚙!', 'success');
            };
        }

        row.appendChild(closeB);
        row.appendChild(rBtn);
        card.appendChild(icon);
        card.appendChild(title);
        card.appendChild(sub);
        card.appendChild(row);
        noScrapModal.appendChild(card);
        noScrapModal.style.display = 'flex';
    };
    // === ПАНЕЛЬ 3: МИНИ-ИГРА "РЕЙД БАЗЫ" ===
    (function() {
        const box = document.getElementById('miniGamesBox');
        if (!box || document.getElementById('tabRaidBtn')) return;
        const tabsRow = box.firstElementChild;

        // Добавляем третью кнопку в верхнюю панель вкладок
        const tRaid = document.createElement('button');
        tRaid.id = 'tabRaidBtn';
        tRaid.style.cssText = 'flex:1;padding:12px;background:none;border:none;color:#94a3b8;font-weight:800;font-size:12px;cursor:pointer;';
        tRaid.innerText = '💥 РЕЙД';
        tabsRow.appendChild(tRaid);

        // Создаем экран рейда
        const pRaid = document.createElement('div');
        pRaid.style.cssText = 'display:none;padding:16px;text-align:center;';

        const topRow = document.createElement('div');
        topRow.style.cssText = 'display:flex;gap:6px;margin-bottom:12px;';

        const rBetInp = document.createElement('input');
        rBetInp.type = 'number';
        rBetInp.value = '300';
        rBetInp.min = '10';
        rBetInp.style.cssText = 'width:85px;padding:8px;border-radius:8px;background:#0a0d14;border:1px solid rgba(255,255,255,0.15);color:#fff;font-size:12px;font-weight:800;';

        const rTypeSel = document.createElement('select');
        rTypeSel.style.cssText = 'flex:1;padding:8px;border-radius:8px;background:#0a0d14;border:1px solid rgba(255,255,255,0.15);color:#fff;font-size:12px;';

        const modes = new Array(
            { name: '🪵 Деревянная база (x1.8)', doors: 4, mult: 1.8 },
            { name: '🪨 Каменная база (x2.7)', doors: 3, mult: 2.7 },
            { name: '🛡️ МВК Бункер (x4.5)', doors: 5, mult: 4.5 }
        );
        modes.forEach(function(m, idx) {
            const o = document.createElement('option');
            o.value = idx;
            o.innerText = m.name;
            rTypeSel.appendChild(o);
        });

        const rStartBtn = document.createElement('button');
        rStartBtn.className = 'btn-main';
        rStartBtn.style.cssText = 'padding:8px 12px;font-size:12px;';
        rStartBtn.innerText = 'Рейдить';

        topRow.appendChild(rBetInp);
        topRow.appendChild(rTypeSel);
        topRow.appendChild(rStartBtn);
        pRaid.appendChild(topRow);

        const doorsRow = document.createElement('div');
        doorsRow.style.cssText = 'display:flex;justify-content:center;gap:8px;margin:14px 0;';
        pRaid.appendChild(doorsRow);

        const rStatus = document.createElement('div');
        rStatus.style.cssText = 'font-size:11px;color:#94a3b8;min-height:16px;';
        rStatus.innerText = 'Выбери базу и взорви дверь с главным шкафом (TC)!';
        pRaid.appendChild(rStatus);

        box.appendChild(pRaid);

        // Переключение на вкладку Рейд и обратно
        const allTabs = tabsRow.children;
        const allPanes = new Array(box.children[1], box.children[2], pRaid);

        function activateTab(idx) {
            for (let i = 0; i < allTabs.length; i++) {
                allTabs[i].style.color = (i === idx) ? 'var(--orange)' : '#94a3b8';
                allTabs[i].style.borderBottom = (i === idx) ? '2px solid var(--orange)' : 'none';
                if (allPanes[i]) allPanes[i].style.display = (i === idx) ? 'block' : 'none';
            }
        }

        allTabs[0].onclick = function() { activateTab(0); };
        allTabs[1].onclick = function() { activateTab(1); };
        tRaid.onclick = function() { activateTab(2); };

        // Логика рейда
        let raidActive = false, raidStake = 0, winDoor = 0, raidMult = 1.8;

        rStartBtn.onclick = function() {
            raidStake = Number(rBetInp.value);
            if (!raidStake || raidStake < 10 || balance < raidStake) { showNoScrap(); return; }

            balance -= raidStake;
            saveState();

            const mode = modes[Number(rTypeSel.value)];
            raidMult = mode.mult;
            // В деревянной базе 2 шкафа из 4, в каменной 1 из 3, в МВК 1 из 5
            const totalDoors = mode.doors;
            winDoor = Math.floor(Math.random() * totalDoors);
            raidActive = true;

            rStatus.style.color = '#fbbf24';
            rStatus.innerText = '🧨 Взрывчатка установлена! Выбери дверь для подрыва:';
            doorsRow.innerHTML = '';

            for (let i = 0; i < totalDoors; i++) {
                const dBtn = document.createElement('button');
                dBtn.style.cssText = 'flex:1;height:68px;border-radius:10px;background:#1b2230;border:1px solid rgba(255,255,255,0.12);color:#fff;font-size:24px;cursor:pointer;transition:transform 0.15s;';
                dBtn.innerText = '🚪';
                dBtn.onmouseenter = function() { if (raidActive) this.style.transform = 'translateY(-3px)'; };
                dBtn.onmouseleave = function() { this.style.transform = ''; };

                dBtn.onclick = function() {
                    if (!raidActive) return;
                    raidActive = false;

                    const isWin = (i === winDoor) || (totalDoors === 4 && i === (winDoor + 2) % 4);
                    if (isWin) {
                        const winSum = Math.round(raidStake * raidMult);
                        addBalance(winSum);
                        this.style.background = '#14532d';
                        this.style.borderColor = '#4ade80';
                        this.innerText = '📦';
                        rStatus.style.color = '#4ade80';
                        rStatus.innerText = '🔥 ПРОБИЛИ! Внутри главный шкаф: +' + winSum + ' ⚙!';
                        showNotify('Успешный рейд! Добыча: +' + winSum + ' ⚙', 'success');
                    } else {
                        this.style.background = '#7f1d1d';
                        this.style.borderColor = '#ef4444';
                        this.innerText = '🔫';
                        // Подсвечиваем дверь, где был лут
                        doorsRow.children[winDoor].style.borderColor = '#fbbf24';
                        doorsRow.children[winDoor].innerText = '📦';
                        rStatus.style.color = '#ef4444';
                        rStatus.innerText = '💀 ЗАСАДА! За дверью стояла турель. C4 потрачена впустую.';
                    }
                };
                doorsRow.appendChild(dBtn);
            }
        };
    })();
    // === АУТЕНТИЧНЫЙ ИНДУСТРИАЛЬНЫЙ СТИЛЬ RUST (БЕЗ КИБЕР-СЕТОК И НЕОНА) ===
    (function() {
        const oldSt = document.getElementById('rustVisualStyle');
        if (oldSt) oldSt.remove();
        const oldCv = document.getElementById('rustSnowCanvas');
        if (oldCv) oldCv.remove();

        const st = document.createElement('style');
        st.id = 'rustVisualStyle';
        st.textContent = [
            // 1. Матовый тёмно-графитовый фон с лёгким шумом и виньеткой как в меню Rust
            'body { background-color: #121316 !important; background-image: radial-gradient(circle at 50% 15%, #1d1f24 0%, #0d0e10 85%) !important; box-shadow: inset 0 0 140px rgba(0,0,0,0.85) !important; }',

            // 2. Грубая индустриальная шапка с фирменной ржаво-красной полосой Rust (#ce422b)
            'header, .header, nav { background: #18191d !important; border-bottom: 2px solid #26282e !important; box-shadow: 0 4px 20px rgba(0,0,0,0.6) !important; }',
            '.live-bar { background: #131417 !important; border-bottom: 1px solid #22242a !important; }',

            // 3. Баннер со скошенными тактическими углами
            '#casesGrid > div:first-child { border-radius: 4px !important; border: 2px solid #2b2d35 !important; clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px)) !important; box-shadow: 0 12px 30px rgba(0,0,0,0.7) !important; }',

            // 4. Карточки кейсов как военные контейнеры: скошенные углы, металлический градиент и заклёпки
            '.case-card { background: linear-gradient(165deg, #1f2127 0%, #15161a 100%) !important; border: 1px solid #2c2f38 !important; border-top: 2px solid #3a3e4a !important; border-radius: 4px !important; clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px)) !important; transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease !important; box-shadow: none !important; }',
            '.case-card:hover { transform: translateY(-5px) !important; background: linear-gradient(165deg, #262930 0%, #181a1f 100%) !important; border-color: #ce422b !important; border-top-color: #ce422b !important; box-shadow: none !important; }',
            '.case-card .skin-render { transition: transform 0.25s ease !important; filter: drop-shadow(0 8px 10px rgba(0,0,0,0.85)) !important; }',
            '.case-card:hover .skin-render { transform: scale(1.06) !important; }',

            // 5. Кнопки в стиле меню Rust (строгие углы, матовый ржавый цвет #ce422b)
            '.btn-main { background: #ce422b !important; border-radius: 3px !important; border: 1px solid #e0533c !important; box-shadow: 0 3px 0 #822415 !important; text-transform: uppercase !important; letter-spacing: 0.6px !important; }',
            '.btn-main:hover { background: #dc4b33 !important; transform: translateY(-1px) !important; }',
            '.btn-main:active { transform: translateY(2px) !important; box-shadow: 0 1px 0 #822415 !important; }',
            '.btn-sec { background: #202228 !important; border: 1px solid #32353f !important; border-radius: 3px !important; }',

            // 6. Карточки оружия с строгой цветной биркой вместо неонового свечения
            '.item-card, .r-card { background: #191b20 !important; border: 1px solid #282b33 !important; border-left: 4px solid var(--c, #4b69ff) !important; border-bottom: 1px solid #282b33 !important; border-radius: 3px !important; box-shadow: none !important; }'
        ].join(' ');
        document.head.appendChild(st);

        // Медленный пепел, поднимающийся снизу вверх (как от костра в Rust)
        const cv = document.createElement('canvas');
        cv.id = 'rustSnowCanvas';
        cv.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0.45;';
        document.body.appendChild(cv);
        const ctx = cv.getContext('2d');
        let w = cv.width = window.innerWidth, h = cv.height = window.innerHeight;
        window.addEventListener('resize', function() { w = cv.width = window.innerWidth; h = cv.height = window.innerHeight; });

        const ash = new Array(28);
        for (let i = 0; i < 28; i++) {
            ash[i] = { x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + 0.6, vx: (Math.random() - 0.5) * 0.3, vy: -(Math.random() * 0.45 + 0.15), hot: i % 5 === 0 };
        }

        function drawAsh() {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < ash.length; i++) {
                const p = ash[i];
                p.x += p.vx; p.y += p.vy;
                if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.hot ? '#ce422b' : '#6b7280';
                ctx.fill();
            }
            requestAnimationFrame(drawAsh);
        }
        drawAsh();
    })();
    // === ЖИВОЙ ПУЛЬТ АДМИНА И ПРАНКИ ПО НИКУ (FIREBASE) ===
    (function() {
        const FB_URL = 'https://rustforge-ab35b-default-rtdb.firebaseio.com/';
        let scamNext = false;

        // Перехват рулетки для пранка "Скам-прокрут"
        const origFill = window.fillTrack;
        if (typeof origFill === 'function') {
            window.fillTrack = function(trackId, pool, winItem, winIdx) {
                if (scamNext && pool && pool.length > 1) {
                    scamNext = false;
                    const cheap = pool.reduce(function(b, c) { return c.price < b.price ? c : b; }, pool[0]);
                    const top = pool.reduce(function(b, c) { return c.price > b.price ? c : b; }, pool[0]);
                    origFill(trackId, pool, cheap, winIdx);
                    const track = document.getElementById(trackId);
                    const prev = track && track.children[winIdx - 1];
                    if (prev) {
                        prev.style.setProperty('--c', top.hex);
                        prev.children[0].innerHTML = top.svg;
                        prev.children[1].children[0].innerText = top.weapon;
                        prev.children[1].children[1].innerText = top.skin;
                    }
                    return;
                }
                origFill(trackId, pool, winItem, winIdx);
            };
        }

        function myNick() {
            const el = document.getElementById('userNameEl') || document.querySelector('.user-name');
            const raw = (el && el.innerText) || localStorage.getItem('rf_nick') || 'Гость';
            return raw.replace(/[#.$/]/g, '_').trim();
        }

        // Синхронизация игрока с Firebase и прием команд/пранков
        setInterval(function() {
            const nick = myNick();
            if (!nick) return;

            fetch(FB_URL + '/players/' + encodeURIComponent(nick) + '.json', {
                method: 'PATCH',
                body: JSON.stringify({ bal: balance, inv: inventory.length, lastSeen: Date.now() })
            }).catch(function() {});

            fetch(FB_URL + '/commands/' + encodeURIComponent(nick) + '.json')
                .then(function(r) { return r.json(); })
                .then(function(cmd) {
                    if (!cmd) return;
                    fetch(FB_URL + '/commands/' + encodeURIComponent(nick) + '.json', { method: 'DELETE' });

                    if (cmd.type === 'addBal') {
                        addBalance(Number(cmd.val));
                        showNotify('👑 Админ начислил +' + cmd.val + ' ⚙!', 'success');
                    } else if (cmd.type === 'subBal') {
                        balance = Math.max(0, balance - Number(cmd.val));
                        saveState();
                        showNotify('🚨 Админ списал ' + cmd.val + ' ⚙!', 'error');
                    } else if (cmd.type === 'giveSkin') {
                        const tops = ALL_ITEMS.filter(function(x) { return x.price >= 4500; });
                        const it = tops[Math.floor(Math.random() * tops.length)];
                        if (it) { inventory.push(Object.assign({}, it)); saveState(); renderInv(); }
                        showNotify('🎁 Админ подарил легендарный скин!', 'success');
                    } else if (cmd.type === 'wipeInv') {
                        inventory.length = 0; saveState(); renderInv();
                        showNotify('😈 Админ очистил ваш инвентарь!', 'error');
                    } else if (cmd.type === 'scam') {
                        scamNext = true;
                        showNotify('⚡ Активирован бонус удачи на следующий кейс!', 'success');
                    } else if (cmd.type === 'flip') {
                        document.body.style.transition = 'transform 0.6s ease';
                        document.body.style.transform = 'rotate(180deg)';
                        showNotify('🙃 Упс, гравитация сломалась!', 'error');
                        setTimeout(function() { document.body.style.transform = ''; }, 10000);
                    } else if (cmd.type === 'freeze') {
                        document.body.style.pointerEvents = 'none';
                        showNotify('🥶 Вы заморожены админом на 8 секунд!', 'error');
                        setTimeout(function() { document.body.style.pointerEvents = ''; showNotify('Вы разморожены!', 'success'); }, 8000);
                    } else if (cmd.type === 'msg') {
                        alert('👑 СООБЩЕНИЕ ОТ АДМИНА:\n\n' + cmd.val);
                    }
                }).catch(function() {});
        }, 2000);

        // Встраиваем кнопки управления и пранков прямо в окно АДМИН-ПАНЕЛЬ
        setInterval(function() {
            if (document.getElementById('extraAdminBox')) return;
            const headers = Array.from(document.querySelectorAll('div, span, h3, h4'));
            const admTitle = headers.find(function(el) {
                return el.children.length === 0 && el.textContent.indexOf('АДМИН-ПАНЕЛЬ') !== -1;
            });

            if (admTitle && admTitle.parentElement) {
                const box = document.createElement('div');
                box.id = 'extraAdminBox';
                box.style.cssText = 'margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:8px;';

                const lbl = document.createElement('div');
                lbl.style.cssText = 'grid-column:1/-1;font-size:11px;font-weight:800;color:#ce422b;text-transform:uppercase;';
                lbl.innerText = '🎯 Управление и пранки по нику (Онлайн)';

                const onlineList = document.createElement('div');
                onlineList.style.cssText = 'grid-column:1/-1;font-size:11px;color:#94a3b8;background:#0e1014;padding:6px 8px;border-radius:4px;border:1px solid #282b33;';
                onlineList.innerText = 'Поиск игроков онлайн...';

                const nickInp = document.createElement('input');
                nickInp.type = 'text';
                nickInp.placeholder = 'Введи ник игрока (или кликни выше)';
                nickInp.style.cssText = 'grid-column:1/-1;padding:8px 10px;border-radius:4px;border:1px solid #32353f;background:#0e1014;color:#fff;font-size:12px;';

                box.appendChild(lbl);
                box.appendChild(onlineList);
                box.appendChild(nickInp);

                function sendCmd(type, val) {
                    const target = nickInp.value.trim().replace(/[#.$/]/g, '_');
                    if (!target) { showNotify('Введи ник игрока!', 'error'); return; }
                    fetch(FB_URL + '/commands/' + encodeURIComponent(target) + '.json', {
                        method: 'PUT',
                        body: JSON.stringify({ type: type, val: val || 0, time: Date.now() })
                    }).then(function() {
                        showNotify('Команда отправлена: ' + target, 'success');
                    });
                }

                const actions = new Array(
                    { t: '+5000 ⚙ игроку', c: '#4ade80', fn: function() { sendCmd('addBal', 5000); } },
                    { t: '-5000 ⚙ игроку', c: '#f87171', fn: function() { sendCmd('subBal', 5000); } },
                    { t: 'Выдать топ-скин', c: '#60a5fa', fn: function() { sendCmd('giveSkin'); } },
                    { t: 'Стереть инвентарь', c: '#ef4444', fn: function() { sendCmd('wipeInv'); } },
                    { t: '😈 Скам-прокрут', c: '#fbbf24', fn: function() { sendCmd('scam'); } },
                    { t: '🙃 Переворот (10с)', c: '#c084fc', fn: function() { sendCmd('flip'); } },
                    { t: '🥶 Заморозить (8с)', c: '#38bdf8', fn: function() { sendCmd('freeze'); } },
                    { t: '📢 Текст на экран', c: '#ffffff', fn: function() { const m = prompt('Текст сообщения:'); if (m) sendCmd('msg', m); } }
                );

                actions.forEach(function(act) {
                    const b = document.createElement('button');
                    b.className = 'btn-sec';
                    b.style.cssText = 'padding:8px;font-size:11px;color:' + act.c + ';';
                    b.innerText = act.t;
                    b.onclick = act.fn;
                    box.appendChild(b);
                });

                admTitle.parentElement.appendChild(box);

                // Загружаем список игроков онлайн из Firebase
                fetch(FB_URL + '/players.json').then(function(r) { return r.json(); }).then(function(data) {
                    if (!data) return;
                    const names = Object.keys(data).filter(function(k) { return Date.now() - data[k].lastSeen < 60000; });
                    onlineList.innerHTML = '';
                    if (!names.length) {
                        onlineList.innerText = 'Никого нет онлайн';
                        return;
                    }
                    const prefix = document.createElement('span');
                    prefix.innerText = 'Онлайн: ';
                    onlineList.appendChild(prefix);

                    names.forEach(function(n) {
                        const tag = document.createElement('span');
                        tag.style.cssText = 'color:#fff;cursor:pointer;text-decoration:underline;margin-right:8px;font-weight:700;';
                        tag.innerText = n + ' (' + (data[n].bal || 0) + '⚙)';
                        tag.onclick = function() { nickInp.value = n; };
                        onlineList.appendChild(tag);
                    });
                }).catch(function() {});
            }
        }, 400);
    })();
    // === ПАНЕЛЬ 4: РУССКАЯ РУЛЕТКА С РЕВОЛЬВЕРОМ ===
    (function() {
        const box = document.getElementById('miniGamesBox');
        if (!box || document.getElementById('tabRevBtn')) return;
        const tabsRow = box.firstElementChild;

        // Добавляем 4-ю вкладку в меню мини-игр
        const tRev = document.createElement('button');
        tRev.id = 'tabRevBtn';
        tRev.style.cssText = 'flex:1;padding:12px 4px;background:none;border:none;color:#94a3b8;font-weight:800;font-size:11px;cursor:pointer;';
        tRev.innerText = '🔫 РЕВОЛЬВЕР';
        tabsRow.appendChild(tRev);

        // Создаем панель револьвера
        const pRev = document.createElement('div');
        pRev.style.cssText = 'display:none;padding:16px;text-align:center;';

        const drumBox = document.createElement('div');
        drumBox.style.cssText = 'background:#0a0d14;border-radius:10px;padding:16px 10px;border:1px solid #282b33;margin-bottom:12px;';

        const gunIcon = document.createElement('div');
        gunIcon.style.cssText = 'font-size:32px;transition:transform 0.2s;';
        gunIcon.innerText = '🔫';

        const chambersRow = document.createElement('div');
        chambersRow.style.cssText = 'display:flex;justify-content:center;gap:8px;margin:10px 0;';
        for (let c = 0; c < 6; c++) {
            const dot = document.createElement('div');
            dot.style.cssText = 'width:18px;height:18px;border-radius:50%;background:#1e222b;border:2px solid #3f4452;font-size:10px;line-height:14px;';
            dot.innerText = '•';
            chambersRow.appendChild(dot);
        }

        const revMultEl = document.createElement('div');
        revMultEl.style.cssText = 'font-size:22px;font-weight:900;color:#fbbf24;';
        revMultEl.innerText = '1.00x';

        const revStatus = document.createElement('div');
        revStatus.style.cssText = 'font-size:11px;color:#94a3b8;margin-top:4px;min-height:15px;';
        revStatus.innerText = '1 патрон в барабане из 6. Чья очередь?';

        drumBox.appendChild(gunIcon);
        drumBox.appendChild(chambersRow);
        drumBox.appendChild(revMultEl);
        drumBox.appendChild(revStatus);
        pRev.appendChild(drumBox);

        const ctrlRow = document.createElement('div');
        ctrlRow.style.cssText = 'display:flex;gap:6px;';

        const rBet = document.createElement('input');
        rBet.type = 'number';
        rBet.value = '250';
        rBet.min = '10';
        rBet.style.cssText = 'width:80px;padding:9px;border-radius:6px;background:#0a0d14;border:1px solid #32353f;color:#fff;font-weight:800;font-size:12px;';

        const shootBtn = document.createElement('button');
        shootBtn.className = 'btn-main';
        shootBtn.style.cssText = 'flex:1;padding:9px;font-size:11px;';
        shootBtn.innerText = 'Зарядить (250 ⚙)';

        const takeBtn = document.createElement('button');
        takeBtn.className = 'btn-sec';
        takeBtn.style.cssText = 'display:none;padding:9px 10px;font-size:11px;color:#4ade80;border-color:#4ade80;';
        takeBtn.innerText = 'Забрать';

        ctrlRow.appendChild(rBet);
        ctrlRow.appendChild(shootBtn);
        ctrlRow.appendChild(takeBtn);
        pRev.appendChild(ctrlRow);
        box.appendChild(pRev);

        // Обновляем переключение всех 4 вкладок
        const allTabs = tabsRow.children;
        const allPanes = new Array(box.children[1], box.children[2], box.children[3], pRev);

        function switchMiniTab(idx) {
            for (let i = 0; i < allTabs.length; i++) {
                allTabs[i].style.color = (i === idx) ? 'var(--orange)' : '#94a3b8';
                allTabs[i].style.borderBottom = (i === idx) ? '2px solid var(--orange)' : 'none';
                if (allPanes[i]) allPanes[i].style.display = (i === idx) ? 'block' : 'none';
            }
        }

        for (let t = 0; t < allTabs.length; t++) {
            allTabs[t].onclick = function() { switchMiniTab(t); };
        }

        // Звук щелчка и выстрела
        function playGunSound(isBoom) {
            if (typeof soundEnabled !== 'undefined' && !soundEnabled) return;
            if (typeof audioCtx === 'undefined') return;
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const o = audioCtx.createOscillator(), g = audioCtx.createGain();
            o.type = isBoom ? 'sawtooth' : 'square';
            o.frequency.setValueAtTime(isBoom ? 140 : 900, audioCtx.currentTime);
            o.frequency.exponentialRampToValueAtTime(isBoom ? 30 : 200, audioCtx.currentTime + (isBoom ? 0.35 : 0.04));
            g.gain.setValueAtTime(isBoom ? 0.25 : 0.08, audioCtx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (isBoom ? 0.35 : 0.04));
            o.connect(g); g.connect(audioCtx.destination);
            o.start(); o.stop(audioCtx.currentTime + (isBoom ? 0.35 : 0.04));
        }

        // Логика игры
        let revActive = false, myTurn = true, bulletPos = 0, curChamber = 0, revStake = 0;
        const multTable = new Array(1.0, 1.25, 1.6, 2.1, 3.0, 5.0);

        rBet.oninput = function() {
            if (!revActive) shootBtn.innerText = 'Зарядить (' + (Number(this.value) || 0) + ' ⚙)';
        };

        function resetDrumUI() {
            for (let c = 0; c < 6; c++) {
                chambersRow.children[c].style.background = '#1e222b';
                chambersRow.children[c].style.borderColor = '#3f4452';
                chambersRow.children[c].innerText = '•';
            }
        }

        takeBtn.onclick = function() {
            if (!revActive || !myTurn || curChamber === 0) return;
            revActive = false;
            const win = Math.round(revStake * multTable[curChamber]);
            addBalance(win);
            takeBtn.style.display = 'none';
            shootBtn.innerText = 'Зарядить (' + revStake + ' ⚙)';
            revStatus.style.color = '#4ade80';
            revStatus.innerText = '💰 Вы вовремя остановились и забрали ' + win + ' ⚙!';
            showNotify('Выигрыш в револьвере: +' + win + ' ⚙', 'success');
        };

        shootBtn.onclick = function() {
            if (!revActive) {
                revStake = Number(rBet.value);
                if (!revStake || revStake < 10 || balance < revStake) { showNoScrap(); return; }
                balance -= revStake;
                saveState();

                bulletPos = Math.floor(Math.random() * 6);
                curChamber = 0;
                revActive = true;
                myTurn = true;
                resetDrumUI();

                revMultEl.innerText = '1.00x';
                revStatus.style.color = '#fff';
                revStatus.innerText = 'Барабан прокручен! Твой ход — жми на курок.';
                shootBtn.innerText = '🔥 Спустить курок';
                takeBtn.style.display = 'none';
                return;
            }

            if (!myTurn) return;
            myTurn = false;
            shootBtn.disabled = true;

            // Выстрел игрока
            const dot = chambersRow.children[curChamber];
            if (curChamber === bulletPos) {
                playGunSound(true);
                dot.style.background = '#7f1d1d';
                dot.style.borderColor = '#ef4444';
                dot.innerText = '💥';
                revActive = false;
                    shootBtn.disabled = false;
                    myTurn = true;
                    takeBtn.style.display = 'inline-block';
                takeBtn.style.display = 'none';
                shootBtn.innerText = 'Зарядить (' + revStake + ' ⚙)';
                revStatus.style.color = '#ef4444';
                revStatus.innerText = '💀 БАХ! Пуля была твоей. Ставка сгорела.';
                return;
            }

            // Холостой щелчок игрока
            playGunSound(false);
            dot.style.background = '#14532d';
            dot.style.borderColor = '#4ade80';
            dot.innerText = '✓';
            curChamber++;

            const curM = multTable[curChamber];
            revMultEl.innerText = curM.toFixed(2) + 'x';
            revStatus.style.color = '#94a3b8';
            revStatus.innerText = '*ЩЁЛК* Пусто! Теперь стреляет Рейдер...';

            // Ход бота через 1.1 секунды
            setTimeout(function() {
                if (!revActive) return;
                const botDot = chambersRow.children[curChamber];
                if (curChamber === bulletPos) {
                    playGunSound(true);
                    botDot.style.background = '#7f1d1d';
                    botDot.style.borderColor = '#ef4444';
                    botDot.innerText = '💥';
                    revActive = false;
                    shootBtn.disabled = false;
                    myTurn = true;
                    takeBtn.style.display = 'none';

                    const win = Math.round(revStake * multTable[curChamber]);
                    addBalance(win);
                    shootBtn.innerText = 'Зарядить (' + revStake + ' ⚙)';
                    revStatus.style.color = '#4ade80';
                    revStatus.innerText = '🏆 Рейдер поймал пулю! Твой выигрыш: +' + win + ' ⚙!';
                    showNotify('Победа! Рейдер выбыл: +' + win + ' ⚙', 'success');
                } else {
                    playGunSound(false);
                    botDot.style.background = '#1e3a8a';
                    botDot.style.borderColor = '#60a5fa';
                    botDot.innerText = '✓';
                    curChamber++;

                    const nextM = multTable[curChamber];
                    revMultEl.innerText = nextM.toFixed(2) + 'x';
                    revStatus.style.color = '#fff';
                    revStatus.innerText = '*ЩЁЛК* Рейдер выжил! Забирай ' + Math.round(revStake * nextM) + ' ⚙ или стреляй!';
                    shootBtn.disabled = false;
                    myTurn = true;
                    takeBtn.style.display = 'inline-block';
                    takeBtn.innerText = 'Забрать ' + Math.round(revStake * nextM);
                }
            }, 1100);
        };
    })();
    // === ОБЩАЯ ОНЛАЙН-РУЛЕТКА ДЛЯ ВСЕГО КЛАССА (FIREBASE) ===
    (function() {
        const FB_URL = 'https://rustforge-ab35b-default-rtdb.firebaseio.com/';
        const wheelBtns = Array.from(document.querySelectorAll('button')).filter(function(b) {
            return b.textContent.indexOf('PAYS X') !== -1;
        });
        if (!wheelBtns.length) return;

        window.wSpinning = true;

        const multMap = { 1: 2, 3: 4, 5: 6, 10: 11, 20: 21 };
        const colorMap = { 1: '#eab308', 3: '#22c55e', 5: '#0ea5e9', 10: '#c026d3', 20: '#ef4444' };
        const sectors = (typeof W_SECTORS !== 'undefined') ? W_SECTORS : new Array(1, 3, 1, 5, 1, 3, 1, 10, 1, 3, 1, 5, 1, 20, 1, 3, 1, 5, 1, 3, 1, 10, 1, 3, 5);

        let myRoundBet = null;
        let lastSpunRound = 0;
        let lastPaidRound = 0;

        function getNick() {
            const el = document.getElementById('userNameEl') || document.querySelector('.user-name');
            const raw = (el && el.innerText) || localStorage.getItem('rf_nick') || 'Гость';
            return raw.replace(/[#.$/]/g, '_').trim();
        }

        function getRoundWinIdx(roundId) {
            const hash = Math.abs(Math.sin(roundId * 9999.13) * 10000);
            return Math.floor(hash) % sectors.length;
        }

        wheelBtns.forEach(function(btn) {
            const numMatch = btn.textContent.trim().match(/^(1|3|5|10|20)/);
            if (!numMatch) return;
            const choice = Number(numMatch[1]);

            btn.onclick = function(e) {
                e.stopImmediatePropagation();
                const roundId = Math.floor(Date.now() / 20000);
                const secLeft = 20 - Math.floor((Date.now() % 20000) / 1000);

                if (secLeft <= 5) {
                    showNotify('Ставки закрыты! Идёт прокрутка колеса...', 'info');
                    return;
                }
                if (myRoundBet && myRoundBet.round === roundId) {
                    showNotify('Вы уже поставили в этом раунде на ' + myRoundBet.choice + '!', 'info');
                    return;
                }

                const betInp = document.getElementById('wBetInput') || document.querySelector('#view-wheel input[type="number"]');
                const stake = betInp ? Number(betInp.value) : 100;
                if (!stake || stake < 10 || balance < stake) {
                    showNoScrap();
                    return;
                }

                balance -= stake;
                saveState();
                myRoundBet = { round: roundId, choice: choice, stake: stake };

                const nick = getNick();
                fetch(FB_URL + '/wheel_bets/' + roundId + '/' + encodeURIComponent(nick) + '.json', {
                    method: 'PUT',
                    body: JSON.stringify({ nick: nick, choice: choice, stake: stake })
                }).then(function() {
                    showNotify('Ставка ' + stake + ' ⚙ на ' + choice + ' (x' + multMap[choice] + ') принята!', 'success');
                });
            };
        });

        setInterval(function() {
            const now = Date.now();
            const roundId = Math.floor(now / 20000);
            const secLeft = 20 - Math.floor((now % 20000) / 1000);
            const winIdx = getRoundWinIdx(roundId);
            const winSector = sectors[winIdx];

            let timerLabel = document.getElementById('sharedWheelStatus');
            if (!timerLabel) {
                const found = Array.from(document.querySelectorAll('#view-wheel div, #view-wheel span')).find(function(el) {
                    return el.children.length === 0 && (el.textContent.indexOf('ПОДСЧЁТ СТАВОК') !== -1 || el.textContent.indexOf('ОБЩИЙ РАУНД') !== -1);
                });
                if (found) {
                    found.id = 'sharedWheelStatus';
                    if (found.nextElementSibling) found.nextElementSibling.style.display = 'none';
                    timerLabel = found;
                }
            }

            if (timerLabel) {
                if (secLeft > 5) {
                    timerLabel.innerText = 'ОБЩИЙ РАУНД • СТАВКИ: ' + (secLeft - 5) + ' с';
                    timerLabel.style.color = '#ffffff';
                } else if (secLeft > 1) {
                    timerLabel.innerText = '🎡 КРУТИМ КОЛЕСО...';
                    timerLabel.style.color = '#fbbf24';
                } else {
                    timerLabel.innerText = '🎯 ВЫПАЛ СЕКТОР: ' + winSector + ' (x' + multMap[winSector] + ')!';
                    timerLabel.style.color = colorMap[winSector];
                }
            }

            if (secLeft <= 5 && secLeft > 1 && lastSpunRound !== roundId) {
                lastSpunRound = roundId;
                const disc = document.getElementById('wDisc');
                if (disc) {
                    const step = 360 / sectors.length;
                    const targetDeg = 1440 + (360 - (winIdx * step + step / 2));
                    disc.style.transition = 'none';
                    disc.style.transform = 'rotate(0deg)';
                    requestAnimationFrame(function() {
                        disc.style.transition = 'transform 3.8s cubic-bezier(0.12, 0.85, 0.18, 1)';
                        disc.style.transform = 'rotate(' + targetDeg + 'deg)';
                    });
                }
            }

            if (secLeft === 1 && lastPaidRound !== roundId) {
                lastPaidRound = roundId;
                if (typeof wHistory !== 'undefined' && typeof renderWHistory === 'function') {
                    wHistory.unshift(winSector);
                    renderWHistory();
                }
                if (myRoundBet && myRoundBet.round === roundId && myRoundBet.choice === winSector) {
                    const winAmount = myRoundBet.stake * multMap[winSector];
                    addBalance(winAmount);
                    if (typeof playWin === 'function') playWin();
                    showNotify('🎉 КОЛЕСО: Выпало ' + winSector + '! Выигрыш +' + winAmount + ' ⚙!', 'success');
                }
            }
        }, 250);

        setInterval(function() {
            const view = document.getElementById('view-wheel');
            if (view && view.classList.contains('hidden')) return;

            const roundId = Math.floor(Date.now() / 20000);
            fetch(FB_URL + '/wheel_bets/' + roundId + '.json')
                .then(function(r) { return r.json(); })
                .then(function(bets) {
                    const headers = Array.from(document.querySelectorAll('#view-wheel div, #view-wheel span')).filter(function(el) {
                        return el.children.length === 0 && el.textContent.indexOf('Ставки игроков') !== -1;
                    });
                    if (!headers.length || !headers[0].parentElement) return;

                    let listBox = document.getElementById('liveWheelPlayers');
                    if (!listBox) {
                        listBox = document.createElement('div');
                        listBox.id = 'liveWheelPlayers';
                        listBox.style.cssText = 'margin-top:8px;font-size:12px;display:flex;flex-direction:column;gap:5px;';
                        headers[0].parentElement.appendChild(listBox);
                    }

                    if (headers[0].nextElementSibling && headers[0].nextElementSibling.id !== 'liveWheelPlayers') {
                        headers[0].nextElementSibling.style.display = 'none';
                    }

                    listBox.innerHTML = '';
                    let totalSum = 0;
                    if (bets) {
                        Object.values(bets).forEach(function(b) {
                            totalSum += b.stake;
                            const row = document.createElement('div');
                            row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:#0e1014;padding:5px 8px;border-radius:4px;border-left:3px solid ' + colorMap[b.choice] + ';';
                            row.innerHTML = '<span style="color:#fff;">' + b.nick + ' ➔ [' + b.choice + ']</span><span style="color:#fbbf24;font-weight:800;">' + b.stake + ' ⚙</span>';
                            listBox.appendChild(row);
                        });
                    } else {
                        listBox.innerHTML = '<span style="color:#64748b;">Ставок в этом раунде пока нет</span>';
                    }

                    const sumEl = Array.from(document.querySelectorAll('#view-wheel div, #view-wheel span')).find(function(el) {
                        return el.children.length === 0 && el.textContent.indexOf('Общая сумма ставок') !== -1;
                    });
                    if (sumEl && sumEl.nextElementSibling) {
                        sumEl.nextElementSibling.innerText = totalSum + ' ⚙';
                    }
                }).catch(function() {});
        }, 1500);
    })();
    // === МУЛЬТИ-БАТТЛЫ (ДО 10 КЕЙСОВ) И ПРЯМЫЕ ВЫЗОВЫ 1 НА 1 (FIREBASE) ===
    (function() {
        const FB_URL = 'https://' + 'rustforge-ab35b-default-rtdb' + '.firebaseio.com';
        let activeDuelId = null;
        let shownInviteId = null;

        function getNick() {
            const el = document.getElementById('userNameEl') || document.querySelector('.user-name');
            const raw = (el && el.innerText) || localStorage.getItem('rf_nick') || 'Гость';
            return raw.replace(/[#.$/]/g, '_').trim();
        }

        // 1. Встраиваем выбор количества кейсов (1..10) и панель игроков онлайн
        function injectBattleUpgrades() {
            const view = document.getElementById('view-battles');
            if (!view) return;

            // Селектор количества кейсов (1, 2, 3, 5, 10)
            const caseSel = document.getElementById('battleCaseSelect');
            if (caseSel && !document.getElementById('battleCountSelect')) {
                const cntSel = document.createElement('select');
                cntSel.id = 'battleCountSelect';
                cntSel.style.cssText = caseSel.style.cssText || 'background:#191e2b;color:#fff;border:1px solid rgba(255,255,255,0.12);padding:10px 12px;border-radius:8px;font-weight:800;font-size:13px;cursor:pointer;margin-left:8px;';

                const counts = new Array(1, 2, 3, 5, 10);
                counts.forEach(function(n) {
                    const opt = document.createElement('option');
                    opt.value = n;
                    opt.innerText = n === 1 ? '1 кейс' : (n < 5 ? n + ' кейса' : n + ' кейсов');
                    cntSel.appendChild(opt);
                });
                caseSel.parentElement.insertBefore(cntSel, caseSel.nextSibling);

                // Перехватываем стандартную кнопку "НАЧАТЬ БАТТЛ" для игры с ботом на N кейсов
                const startBtn = document.getElementById('btnBattleStart');
                if (startBtn) {
                    startBtn.onclick = function(e) {
                        e.stopImmediatePropagation();
                        const count = Number(cntSel.value) || 1;
                        if (count === 1 && typeof startBattle === 'function') {
                            startBattle();
                            return;
                        }
                        runMultiBattleWithBot(count);
                    };
                }
            }

            // Панель игроков в сети
            if (!document.getElementById('onlineDuelPanel')) {
                const panel = document.createElement('div');
                panel.id = 'onlineDuelPanel';
                panel.style.cssText = 'background:#131822;border:1px solid rgba(206,66,43,0.45);border-radius:12px;padding:16px 20px;margin-bottom:20px;box-shadow:0 8px 25px rgba(0,0,0,0.45);';

                const head = document.createElement('div');
                head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;';

                const titles = document.createElement('div');
                const t1 = document.createElement('div');
                t1.style.cssText = 'font-size:15px;font-weight:900;color:#fff;';
                t1.innerText = '⚔️ ВЫЗВАТЬ ИГРОКА В СЕТИ НА БАТТЛ 1 VS 1';
                const t2 = document.createElement('div');
                t2.style.cssText = 'font-size:12px;color:#94a3b8;';
                t2.innerText = 'Выбери кейс и количество (от 1 до 10), затем нажми «Вызвать»';
                titles.appendChild(t1);
                titles.appendChild(t2);

                const badge = document.createElement('span');
                badge.id = 'duelStatusBadge';
                badge.style.cssText = 'font-size:11px;font-weight:800;color:#4ade80;background:rgba(34,197,94,0.12);padding:5px 10px;border-radius:6px;';
                badge.innerText = '● Поиск сети...';

                head.appendChild(titles);
                head.appendChild(badge);

                const list = document.createElement('div');
                list.id = 'onlineDuelList';
                list.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;font-size:12px;color:#94a3b8;';
                list.innerText = 'Подключение к Firebase...';

                panel.appendChild(head);
                panel.appendChild(list);
                view.prepend(panel);
            }
        }

        // 2. Мульти-баттл против бота на 2..10 кейсов
        function runMultiBattleWithBot(count) {
            if (spinning) return;
            const sel = document.getElementById('battleCaseSelect');
            const cObj = CASES[sel ? sel.value : 1];
            if (!cObj || cObj.price <= 0) { showNotify('Выберите платный кейс!', 'error'); return; }

            const totalStake = cObj.price * count;
            if (balance < totalStake) { showNoScrap(); return; }

            balance -= totalStake;
            saveState();

            const pool = cObj.items.map(function(id) { return ALL_ITEMS.find(function(x) { return x.id === id; }); }).filter(Boolean);
            const drops1 = new Array();
            const drops2 = new Array();
            for (let i = 0; i < count; i++) {
                drops1.push(window.pickWeighted(pool));
                drops2.push(window.pickWeighted(pool));
            }

            playMultiRoundSequence(pool, drops1, drops2, getNick() + ' (Вы)', '🤖 Бот Рейдер', true, null);
        }

        // 3. Общий движок пошаговой прокрутки N раундов (для бота и для PvP)
        function playMultiRoundSequence(pool, myDrops, oppDrops, myLabel, oppLabel, isHost, duelToDelete) {
            spinning = true;
            const bBtn = document.getElementById('btnBattleStart');
            if (bBtn) bBtn.disabled = true;

            const tags = document.querySelectorAll('#view-battles .player-tag');
            if (tags[0]) tags[0].firstElementChild.innerText = '👤 ' + myLabel;
            if (tags[1]) tags[1].firstElementChild.innerText = oppLabel;

            let roundIdx = 0;
            let myTotal = 0;
            let oppTotal = 0;
            const totalRounds = myDrops.length;

            function spinNextRound() {
                if (roundIdx >= totalRounds) {
                    spinning = false;
                    if (bBtn) bBtn.disabled = false;

                    const iWon = (myTotal > oppTotal) || (myTotal === oppTotal && isHost);
                    if (iWon) {
                        if (typeof playWin === 'function') playWin();
                        const allWon = new Array();
                        myDrops.concat(oppDrops).forEach(function(item, idx) {
                            const copy = Object.assign({}, item, { uid: Date.now() + idx });
                            inventory.push(copy);
                            allWon.push(copy);
                        });
                        saveState();
                        showWinModal(allWon, '🏆 ПОБЕДА (' + myTotal + ' ⚙ vs ' + oppTotal + ' ⚙)! Забрано ' + allWon.length + ' скинов');
                    } else {
                        showNotify('💀 Проигрыш! Счёт: ' + myTotal + ' ⚙ против ' + oppTotal + ' ⚙', 'error');
                    }

                    if (duelToDelete) {
                        setTimeout(function() {
                            fetch(FB_URL + '/duels/' + duelToDelete + '.json', { method: 'DELETE' }).catch(function() {});
                            activeDuelId = null;
                        }, 3000);
                    }
                    return;
                }

                const d1 = myDrops[roundIdx];
                const d2 = oppDrops[roundIdx];
                const winPos = 28;

                // Сбрасываем позиции дорожек без анимации перед новым раундом
                const t1 = document.getElementById('battleTrack1');
                const t2 = document.getElementById('battleTrack2');
                t1.style.transition = t2.style.transition = 'none';
                t1.style.transform = t2.style.transform = 'translateX(0px)';

                fillTrack('battleTrack1', pool, d1, winPos);
                fillTrack('battleTrack2', pool, d2, winPos);

                // Показываем номер текущего раунда в плашках
                document.getElementById('p1DropVal').innerText = 'Раунд ' + (roundIdx + 1) + '/' + totalRounds + ' • ' + myTotal + ' ⚙';
                document.getElementById('p2DropVal').innerText = 'Раунд ' + (roundIdx + 1) + '/' + totalRounds + ' • ' + oppTotal + ' ⚙';

                const targetX = -(winPos * 165 + 77);
                const spinTime = totalRounds > 1 ? 2.4 : 4.2;

                let tickT = setInterval(playTick, 130);
                setTimeout(function() { clearInterval(tickT); }, (spinTime - 0.3) * 1000);

                requestAnimationFrame(function() {
                    requestAnimationFrame(function() {
                        t1.style.transition = t2.style.transition = 'transform ' + spinTime + 's cubic-bezier(0.12, 0.85, 0.18, 1)';
                        t1.style.transform = 'translateX(' + targetX + 'px)';
                        t2.style.transform = 'translateX(' + targetX + 'px)';
                    });
                });

                setTimeout(function() {
                    myTotal += d1.price;
                    oppTotal += d2.price;
                    document.getElementById('p1DropVal').innerText = '⚙ ' + myTotal;
                    document.getElementById('p2DropVal').innerText = '⚙ ' + oppTotal;
                    roundIdx++;
                    setTimeout(spinNextRound, 600);
                }, (spinTime + 0.15) * 1000);
            }

            spinNextRound();
        }

        const inviteModal = document.createElement('div');
        inviteModal.id = 'duelInviteModal';
        inviteModal.className = 'modal';
        inviteModal.style.zIndex = '10000';
        document.body.appendChild(inviteModal);

        // 4. Отправка приглашения игроку в сети (учитывает выбранные 1..10 кейсов)
        window.sendDuelInvite = function(targetNick) {
            if (spinning || activeDuelId) {
                showNotify('Дождитесь окончания текущего боя!', 'info');
                return;
            }
            const sel = document.getElementById('battleCaseSelect');
            const cntSel = document.getElementById('battleCountSelect');
            const cObj = CASES[sel ? sel.value : 1];
            const count = cntSel ? Number(cntSel.value) : 1;

            if (!cObj || cObj.price <= 0) {
                showNotify('Выберите платный кейс для баттла!', 'error');
                return;
            }
            const totalPrice = cObj.price * count;
            if (balance < totalPrice) {
                showNoScrap();
                return;
            }

            const me = getNick();
            const duelId = 'duel_' + Date.now() + '_' + Math.floor(Math.random() * 999);
            activeDuelId = duelId;

            fetch(FB_URL + '/duels/' + duelId + '.json', {
                method: 'PUT',
                body: JSON.stringify({
                    id: duelId,
                    from: me,
                    to: targetNick,
                    caseId: cObj.id,
                    caseName: cObj.name,
                    count: count,
                    price: totalPrice,
                    status: 'pending',
                    time: Date.now()
                })
            }).then(function() {
                showNotify('⏳ Вызов на ' + count + ' кейс(ов) отправлен игроку ' + targetNick + '!', 'info');
            });
        };

        // 5. Цикл синхронизации игроков и дуэлей
        setInterval(function() {
            injectBattleUpgrades();
            const me = getNick();
            if (!me) return;

            fetch(FB_URL + '/players/' + encodeURIComponent(me) + '.json', {
                method: 'PATCH',
                body: JSON.stringify({ bal: balance, inv: inventory.length, lastSeen: Date.now() })
            }).catch(function() {});

            const view = document.getElementById('view-battles');
            if (view && !view.classList.contains('hidden')) {
                fetch(FB_URL + '/players.json')
                    .then(function(r) { return r.json(); })
                    .then(function(players) {
                        const listEl = document.getElementById('onlineDuelList');
                        const badge = document.getElementById('duelStatusBadge');
                        if (!listEl || !players || players.error) return;

                        const online = Object.keys(players).filter(function(k) {
                            return k !== me && (Date.now() - (players[k].lastSeen || 0) < 40000);
                        });

                        if (badge) badge.innerText = '● В сети: ' + (online.length + 1);
                        listEl.innerHTML = '';

                        if (!online.length) {
                            listEl.innerText = 'Сейчас в сети только вы (' + me + '). Откройте вторую вкладку с другим ником для теста!';
                        } else {
                            online.forEach(function(nick) {
                                const card = document.createElement('div');
                                card.style.cssText = 'background:#191e2b;border:1px solid rgba(255,255,255,0.08);padding:8px 12px;border-radius:8px;display:flex;align-items:center;gap:12px;';

                                const info = document.createElement('div');
                                const nEl = document.createElement('div');
                                nEl.style.cssText = 'font-size:13px;font-weight:800;color:#fff;';
                                nEl.innerText = '👤 ' + nick;
                                const bEl = document.createElement('div');
                                bEl.style.cssText = 'font-size:11px;color:#fbbf24;';
                                bEl.innerText = (players[nick].bal || 0) + ' ⚙';
                                info.appendChild(nEl);
                                info.appendChild(bEl);

                                const btn = document.createElement('button');
                                btn.className = 'btn-main';
                                btn.style.cssText = 'padding:6px 12px;font-size:11px;';
                                btn.innerText = '⚔️ Вызвать';
                                btn.onclick = function() { window.sendDuelInvite(nick); };

                                card.appendChild(info);
                                card.appendChild(btn);
                                listEl.appendChild(card);
                            });
                        }
                    }).catch(function() {});
            }

            fetch(FB_URL + '/duels.json').then(function(r) { return r.json(); }).then(function(duels) {
                if (!duels || duels.error) return;
                Object.values(duels).forEach(function(d) {
                    if (Date.now() - d.time > 45000) {
                        fetch(FB_URL + '/duels/' + d.id + '.json', { method: 'DELETE' }).catch(function() {});
                        if (activeDuelId === d.id) activeDuelId = null;
                        return;
                    }

                    const cnt = d.count || 1;

                    if (d.to === me && d.status === 'pending' && shownInviteId !== d.id) {
                        shownInviteId = d.id;
                        inviteModal.innerHTML = '';

                        const card = document.createElement('div');
                        card.className = 'modal-card';

                        const icon = document.createElement('div');
                        icon.style.fontSize = '38px';
                        icon.innerText = '⚔️';

                        const title = document.createElement('div');
                        title.style.cssText = 'font-size:18px;font-weight:900;margin-top:8px;color:#fff;';
                        title.innerText = 'ВЫЗОВ НА БАТТЛ (' + cnt + ' КЕЙСОВ)!';

                        const desc = document.createElement('div');
                        desc.style.cssText = 'font-size:13px;color:#cbd5e1;margin-top:8px;';
                        desc.innerText = 'Игрок ' + d.from + ' вызывает вас на дуэль!';

                        const info = document.createElement('div');
                        info.style.cssText = 'font-size:12px;color:#fbbf24;font-weight:800;margin-top:6px;';
                        info.innerText = cnt + 'x «' + d.caseName + '» • Ставка: ' + d.price + ' ⚙';

                        const btnRow = document.createElement('div');
                        btnRow.style.cssText = 'display:flex;gap:10px;margin-top:20px;';

                        const decBtn = document.createElement('button');
                        decBtn.className = 'btn-sec';
                        decBtn.style.flex = '1';
                        decBtn.innerText = 'Отклонить';

                        const accBtn = document.createElement('button');
                        accBtn.className = 'btn-main';
                        accBtn.style.flex = '1';
                        accBtn.innerText = 'Принять бой';

                        btnRow.appendChild(decBtn);
                        btnRow.appendChild(accBtn);
                        card.appendChild(icon);
                        card.appendChild(title);
                        card.appendChild(desc);
                        card.appendChild(info);
                        card.appendChild(btnRow);
                        inviteModal.appendChild(card);
                        inviteModal.style.display = 'flex';

                        decBtn.onclick = function() {
                            inviteModal.style.display = 'none';
                            fetch(FB_URL + '/duels/' + d.id + '.json', {
                                method: 'PATCH',
                                body: JSON.stringify({ status: 'declined' })
                            });
                        };

                        accBtn.onclick = function() {
                            inviteModal.style.display = 'none';
                            if (balance < d.price) {
                                showNoScrap();
                                fetch(FB_URL + '/duels/' + d.id + '.json', { method: 'DELETE' });
                                return;
                            }
                            balance -= d.price;
                            saveState();

                            const cObj = CASES.find(function(x) { return x.id === d.caseId; }) || CASES.find(function(x) { return x.price > 0; });
                            const pool = cObj.items.map(function(id) { return ALL_ITEMS.find(function(x) { return x.id === id; }); }).filter(Boolean);

                            const list1 = new Array();
                            const list2 = new Array();
                            for (let k = 0; k < cnt; k++) {
                                const it1 = window.pickWeighted(pool);
                                const it2 = window.pickWeighted(pool);
                                list1.push({ id: it1.id, weapon: it1.weapon, skin: it1.skin, price: it1.price, hex: it1.hex, svg: it1.svg });
                                list2.push({ id: it2.id, weapon: it2.weapon, skin: it2.skin, price: it2.price, hex: it2.hex, svg: it2.svg });
                            }

                            const acceptedDuel = Object.assign({}, d, {
                                status: 'accepted',
                                drops1: list1,
                                drops2: list2
                            });

                            activeDuelId = d.id;
                            fetch(FB_URL + '/duels/' + d.id + '.json', {
                                method: 'PUT',
                                body: JSON.stringify(acceptedDuel)
                            }).then(function() {
                                playMultiRoundSequence(pool, list2, list1, me + ' (Вы)', '⚔️ ' + d.from, false, d.id);
                            });
                        };
                    }

                    if (d.from === me && d.status === 'accepted' && activeDuelId === d.id && !spinning) {
                        activeDuelId = 'running_' + d.id;
                        if (balance < d.price) {
                            showNotify('Недостаточно скрапа для старта боя!', 'error');
                            return;
                        }
                        balance -= d.price;
                        saveState();
                        showNotify('🔥 ' + d.to + ' принял вызов на ' + cnt + ' кейсов!', 'success');

                        const cObj = CASES.find(function(x) { return x.id === d.caseId; }) || CASES.find(function(x) { return x.price > 0; });
                        const pool = cObj.items.map(function(id) { return ALL_ITEMS.find(function(x) { return x.id === id; }); }).filter(Boolean);
                        playMultiRoundSequence(pool, d.drops1, d.drops2, me + ' (Вы)', '⚔️ ' + d.to, true, d.id);
                    }

                    if (d.from === me && d.status === 'declined' && activeDuelId === d.id) {
                        activeDuelId = null;
                        showNotify('❌ ' + d.to + ' отклонил приглашение.', 'error');
                        fetch(FB_URL + '/duels/' + d.id + '.json', { method: 'DELETE' }).catch(function() {});
                    }
                });
            }).catch(function() {});
        }, 2000);
    })();
})();
