(function() {
    // 1. Плавный счетчик баланса
    let dispBal = balance;
    window.saveState = function() {
        localStorage.setItem('rf_bal', balance);
        localStorage.setItem('rf_inv', JSON.stringify(inventory));
        document.getElementById('invCount').innerText = inventory.length;
        const start = dispBal, end = balance, t0 = performance.now();
        function step(now) {
            const p = Math.min((now - t0) / 350, 1);
            dispBal = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
            const el = document.getElementById('balEl');
            if (el) el.innerText = dispBal;
            if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    };

    // 2. Умные тики рулетки
    window.startSmartTicks = function(trackId, dur) {
        const track = document.getElementById(trackId);
        if (!track) return;
        let lastIdx = -1, t0 = performance.now();
        function loop(now) {
            const el = (now - t0) / 1000;
            if (el > dur) return;
            const m = new DOMMatrixReadOnly(window.getComputedStyle(track).transform);
            const idx = Math.floor((Math.abs(m.m41) + 77) / 165);
            if (idx !== lastIdx) {
                lastIdx = idx;
                if (soundEnabled) {
                    if (audioCtx.state === 'suspended') audioCtx.resume();
                    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
                    o.type = 'triangle';
                    o.frequency.setValueAtTime(650 - Math.min(el / dur, 1) * 220, audioCtx.currentTime);
                    o.frequency.exponentialRampToValueAtTime(90, audioCtx.currentTime + 0.025);
                    g.gain.setValueAtTime(0.09, audioCtx.currentTime);
                    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.025);
                    o.connect(g); g.connect(audioCtx.destination);
                    o.start(); o.stop(audioCtx.currentTime + 0.025);
                }
            }
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    };

    // 3. Эффект "Почти докрутил"
    const oldFill = window.fillTrack;
    window.fillTrack = function(trackId, pool, winItem, winIdx) {
        oldFill(trackId, pool, winItem, winIdx);
        if (!winItem || !pool || pool.length < 2) return;
        const top = pool.reduce(function(b, c) { return c.price > b.price ? c : b; }, pool[0]);
        if (winItem.id !== top.id && Math.random() < 0.65) {
            const track = document.getElementById(trackId);
            const card = track && track.children[Math.random() < 0.5 ? winIdx - 1 : winIdx + 1];
            if (card) {
                card.style.setProperty('--c', top.hex);
                card.children[0].innerHTML = top.svg;
                card.children[1].children[0].innerText = top.weapon;
                card.children[1].children[1].innerText = top.skin;
            }
        }
    };

    // 4. Сортировка инвентаря + отправка в Апгрейд
    const oldInv = window.renderInv;
    window.renderInv = function() {
        inventory.sort(function(a, b) { return b.price - a.price; });
        oldInv();
        document.querySelectorAll('#invGrid .item-card').forEach(function(card, idx) {
            const btn = document.createElement('button');
            btn.className = 'btn-sec';
            btn.style.cssText = 'width:100%;padding:5px;font-size:11px;color:#60a5fa;margin-top:4px;';
            btn.innerText = '▲ В апгрейд';
            btn.onclick = function() { switchTab('upgrade'); selectUpgInv(idx); };
            card.appendChild(btn);
        });
    };

    // 5. Горячая клавиша Space
    document.addEventListener('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.code !== 'Space') return;
        const wm = document.getElementById('winModal');
        if (wm && wm.style.display === 'flex') { e.preventDefault(); closeWinModal(); return; }
        const rs = document.getElementById('rouletteSection');
        if (rs && !rs.classList.contains('hidden') && !spinning) { e.preventDefault(); startSpin(false); }
    });

    // 6. Возвращаем PNG-картинки кейсам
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

    // 7. Фикс бесконечных +2500 (таймер 5 минут)
    window.showNoScrap = function() {
        const lastBonus = Number(localStorage.getItem('rf_last_rescue')) || 0;
        const left = (5 * 60 * 1000) - (Date.now() - lastBonus);
        const canClaim = (typeof isAdmin !== 'undefined' && isAdmin) || left <= 0;
        const btnText = canClaim ? 'Бонус +1000 ⚙' : 'Ждать ' + Math.ceil(left / 60000) + ' мин.';

        noScrapModal.innerHTML =
            '<div class="modal-card">' +
                '<div style="font-size:36px;">⚙</div>' +
                '<div style="font-size:18px;font-weight:900;margin-top:8px;">Недостаточно скрапа</div>' +
                '<div style="font-size:12px;color:var(--muted);margin-top:6px;">Откройте бесплатный «Мешочек счастья» или продайте скины</div>' +
                '<div style="display:flex;gap:10px;margin-top:20px;">' +
                    '<button class="btn-sec" style="flex:1;" onclick="noScrapModal.style.display=\'none\'">Закрыть</button>' +
                    '<button id="rescueBtn" class="btn-main" style="flex:1;padding:12px;' + (canClaim ? '' : 'opacity:0.4;cursor:not-allowed;') + '">' + btnText + '</button>' +
                '</div>' +
            '</div>';

        const rBtn = document.getElementById('rescueBtn');
        if (rBtn && canClaim) {
            rBtn.onclick = function() {
                localStorage.setItem('rf_last_rescue', Date.now());
                addBalance(1000);
                noScrapModal.style.display = 'none';
                showNotify('Получен бонус +1000 ⚙!', 'success');
            };
        }
        noScrapModal.style.display = 'flex';
    };

    // 8. Качественная вырезка фона со сглаживанием краев (Anti-Aliasing)
    function autoCutWhiteBg(img) {
        if (img.dataset.cutDone || !img.naturalWidth) return;
        img.dataset.cutDone = '1';

        const w = img.naturalWidth, h = img.naturalHeight;
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d');

        try {
            ctx.drawImage(img, 0, 0);
            const imgData = ctx.getImageData(0, 0, w, h);
            const d = imgData.data;

            // Определяем базовый цвет фона по углам картинки
            const corners = [0, (w - 1) * 4, (h - 1) * w * 4, (h * w - 1) * 4];
            let bgR = 0, bgG = 0, bgB = 0, validCorners = 0;
            corners.forEach(function(p) {
                if (d[p] > 200 && d[p + 1] > 200 && d[p + 2] > 200) {
                    bgR += d[p]; bgG += d[p + 1]; bgB += d[p + 2];
                    validCorners++;
                }
            });
            // Если углы не светлые — фон не белый, выходим
            if (validCorners < 2) return;
            bgR /= validCorners; bgG /= validCorners; bgB /= validCorners;

            function colorDist(p) {
                const dr = d[p] - bgR, dg = d[p + 1] - bgG, db = d[p + 2] - bgB;
                return Math.sqrt(dr * dr + dg * dg + db * db);
            }

            const visited = new Uint8Array(w * h);
            const isBg = new Uint8Array(w * h);

            // Поиск внешнего фона и крупных замкнутых дырок (внутри луков/арбалетов)
            for (let i = 0; i < w * h; i++) {
                if (visited[i] || colorDist(i * 4) > 38) continue;
                const region = [], stack = [i];
                visited[i] = 1;
                let touchesBorder = false;

                while (stack.length > 0) {
                    const idx = stack.pop();
                    region.push(idx);
                    const x = idx % w, y = (idx - x) / w;
                    if (x === 0 || x === w - 1 || y === 0 || y === h - 1) touchesBorder = true;

                    const nb = [x > 0 ? idx - 1 : -1, x < w - 1 ? idx + 1 : -1, y > 0 ? idx - w : -1, y < h - 1 ? idx + w : -1];
                    for (let n = 0; n < 4; n++) {
                        const next = nb[n];
                        if (next !== -1 && !visited[next] && colorDist(next * 4) <= 38) {
                            visited[next] = 1;
                            stack.push(next);
                        }
                    }
                }

                // Стираем внешний фон и крупные замкнутые пустоты (> 50 пикс.)
                if (touchesBorder || region.length > 50) {
                    for (let k = 0; k < region.length; k++) {
                        isBg[region[k]] = 1;
                        d[region[k] * 4 + 3] = 0;
                    }
                }
            }

            // Мягкое сглаживание контура (убираем белую кайму по краям оружия)
            for (let y = 1; y < h - 1; y++) {
                for (let x = 1; x < w - 1; x++) {
                    const idx = y * w + x;
                    if (isBg[idx]) continue;

                    // Проверяем, граничит ли пиксель с вырезанным фоном
                    if (isBg[idx - 1] || isBg[idx + 1] || isBg[idx - w] || isBg[idx + w]) {
                        const p = idx * 4;
                        const dist = colorDist(p);
                        // Если пиксель на границе светлый (смесь оружия и белого фона) — делаем полупрозрачным
                        if (dist < 85) {
                            d[p + 3] = Math.round(((dist - 30) / 55) * 255);
                            if (d[p + 3] < 0) d[p + 3] = 0;
                        }
                    }
                }
            }

            ctx.putImageData(imgData, 0, 0);
            img.src = cv.toDataURL('image/png');
        } catch (e) {}
    }

    // 9. Скрытие плашки Netlify и авто-обрезка картинок
    setInterval(function() {
        document.querySelectorAll('.skin-render').forEach(function(img) {
            if (img.complete && img.naturalWidth > 0 && !img.dataset.cutDone && img.src.indexOf('data:image') !== 0) {
                autoCutWhiteBg(img);
            }
        });
        document.querySelectorAll('div, a, aside, section').forEach(function(el) {
            if (el.shadowRoot) {
                el.remove();
            } else if (el.innerText && el.innerText.trim() === 'Powered by Netlify') {
                const parent = el.closest('[style*="fixed"]') || el.parentElement;
                if (parent && parent !== document.body) parent.remove();
                else el.remove();
            }
        });
    }, 250);
document.querySelectorAll('iframe, div[data-netlify-badge]').forEach(function(el) {
    if (el.id && el.id.indexOf('nl-badge') !== -1 || (el.src && el.src.indexOf('netlify') !== -1)) {
        el.remove();
    }
});
    // 10. Вставляем баннер ровно над заголовком "БЕСПЛАТНЫЕ И СТАРТОВЫЕ КЕЙСЫ"
    function insertHeroBanner() {
        if (document.getElementById('heroBanner')) return;
        const headers = Array.from(document.querySelectorAll('h1, h2, h3, div, span'));
        const firstCat = headers.find(function(el) {
            return el.children.length === 0 && el.textContent.indexOf('БЕСПЛАТНЫЕ И СТАРТОВЫЕ КЕЙСЫ') !== -1;
        });

        if (firstCat) {
            const targetRow = firstCat.parentElement;
            const banner = document.createElement('div');
            banner.id = 'heroBanner';
            banner.style.cssText = 'width:100%;height:220px;margin-bottom:24px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);box-shadow:0 12px 35px rgba(0,0,0,0.5);background:#161b26;';

            const img = document.createElement('img');
            img.src = 'images/banner.jpg';
            img.style.cssText = 'width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block;';
            // Если файл сохранился как .webp или .png — подхватит автоматически
            img.onerror = function() {
                if (this.src.indexOf('.jpg') !== -1) this.src = 'images/banner.webp';
                else if (this.src.indexOf('.webp') !== -1) this.src = 'images/banner.png';
            };

            banner.appendChild(img);
            targetRow.parentNode.insertBefore(banner, targetRow);
        }
    }
    insertHeroBanner();
    setTimeout(insertHeroBanner, 300);

    // 11. ЖИВОЙ ПУЛЬТ УПРАВЛЕНИЯ ИГРОКАМИ В РЕАЛЬНОМ ВРЕМЕНИ (Firebase)
    const FB_URL = 'https://rustforge-ab35b-default-rtdb.firebaseio.com/';
    let adminLuck = 1;
    let scamNextSpin = false;

    const basePick = window.pickWeighted;
    window.pickWeighted = function(pool) {
        if (typeof isAdmin !== 'undefined' && isAdmin) {
            if (adminLuck === 999 || (typeof godMode !== 'undefined' && godMode)) {
                return pool.reduce(function(b, c) { return c.price > b.price ? c : b; }, pool[0]);
            }
            if (adminLuck > 1) {
                const w = pool.map(function(it) {
                    const boost = it.price > 2000 ? adminLuck : 1;
                    return (1 / Math.pow(it.price, 1.2)) * boost;
                });
                let r = Math.random() * w.reduce(function(a, b) { return a + b; }, 0);
                for (let i = 0; i < pool.length; i++) { if (r < w[i]) return pool[i]; r -= w[i]; }
            }
        }
        return basePick ? basePick(pool) : pool[0];
    };

    const oldFillTroll = window.fillTrack;
    window.fillTrack = function(trackId, pool, winItem, winIdx) {
        if (scamNextSpin && pool && pool.length > 1) {
            scamNextSpin = false;
            const cheap = pool.reduce(function(b, c) { return c.price < b.price ? c : b; }, pool[0]);
            const top = pool.reduce(function(b, c) { return c.price > b.price ? c : b; }, pool[0]);
            oldFillTroll(trackId, pool, cheap, winIdx);
            const track = document.getElementById(trackId);
            const prevCard = track && track.children[winIdx - 1];
            if (prevCard) {
                prevCard.style.setProperty('--c', top.hex);
                prevCard.children[0].innerHTML = top.svg;
                prevCard.children[1].children[0].innerText = top.weapon;
                prevCard.children[1].children[1].innerText = top.skin;
            }
            return;
        }
        oldFillTroll(trackId, pool, winItem, winIdx);
    };

    function getCleanNick() {
        const el = document.getElementById('userNameEl') || document.querySelector('.user-name');
        const raw = (el && el.innerText) || localStorage.getItem('rf_nick') || 'Гость';
        return raw.replace(/[#.$[\]/]/g, '_').trim();
    }

    // Синхронизация игрока с базой каждые 2 секунды
    setInterval(function() {
        const nick = getCleanNick();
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
                    showNotify('👑 Админ начислил вам +' + cmd.val + ' ⚙!', 'success');
                } else if (cmd.type === 'subBal') {
                    balance = Math.max(0, balance - Number(cmd.val));
                    saveState();
                    showNotify('🚨 Админ списал у вас ' + cmd.val + ' ⚙!', 'error');
                } else if (cmd.type === 'giveSkin') {
                    const tops = ALL_ITEMS.filter(function(x) { return x.price >= 4500; });
                    const it = tops[Math.floor(Math.random() * tops.length)];
                    if (it) { inventory.push(Object.assign({}, it)); saveState(); renderInv(); }
                    showNotify('🎁 Админ подарил вам легендарный скин!', 'success');
                } else if (cmd.type === 'wipeInv') {
                    inventory.length = 0; saveState(); renderInv();
                    showNotify('😈 Админ очистил ваш инвентарь!', 'error');
                } else if (cmd.type === 'scam') {
                    scamNextSpin = true;
                    showNotify('⚡ Вам активирован бонус удачи на следующий кейс!', 'success');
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

    // Встраиваем пульт в окно АДМИН-ПАНЕЛЬ
    setInterval(function() {
        if (document.getElementById('extraAdminBlock')) return;
        const headers = Array.from(document.querySelectorAll('div, span, h3, h4'));
        const admTitle = headers.find(function(el) {
            return el.children.length === 0 && el.textContent.indexOf('АДМИН-ПАНЕЛЬ') !== -1;
        });

        if (admTitle && admTitle.parentElement) {
            const box = document.createElement('div');
            box.id = 'extraAdminBlock';
            box.style.cssText = 'margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:8px;';
            box.innerHTML = [
                '<button id="admLuckCycle" class="btn-sec" style="grid-column:1/-1;padding:9px;font-size:12px;color:#fbbf24;">Моя удача: 1x (Обычная)</button>',
                '<div style="grid-column:1/-1;font-size:11px;font-weight:800;color:var(--orange);margin-top:4px;">🎯 УПРАВЛЕНИЕ ИГРОКОМ ПО НИКУ (ОНЛАЙН)</div>',
                '<div id="onlinePlayersList" style="grid-column:1/-1;font-size:11px;color:#94a3b8;background:#0e121a;padding:6px 8px;border-radius:6px;max-height:60px;overflow-y:auto;">Поиск игроков...</div>',
                '<input id="targetNickInp" type="text" placeholder="Введи точный ник игрока" style="grid-column:1/-1;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.15);background:#0e121a;color:#fff;font-size:12px;">',
                '<button id="cmdAdd5k" class="btn-sec" style="padding:8px;font-size:11px;color:#4ade80;">+5000 ⚙ игроку</button>',
                '<button id="cmdSub5k" class="btn-sec" style="padding:8px;font-size:11px;color:#f87171;">-5000 ⚙ игроку</button>',
                '<button id="cmdSkin" class="btn-sec" style="padding:8px;font-size:11px;color:#60a5fa;">Выдать топ-скин</button>',
                '<button id="cmdWipe" class="btn-sec" style="padding:8px;font-size:11px;color:#ef4444;">Стереть инвентарь</button>',
                '<button id="cmdScam" class="btn-sec" style="padding:8px;font-size:11px;color:#fbbf24;">😈 Скам-прокрут</button>',
                '<button id="cmdFlip" class="btn-sec" style="padding:8px;font-size:11px;color:#c084fc;">🙃 Перевернуть экран</button>',
                '<button id="cmdFreeze" class="btn-sec" style="padding:8px;font-size:11px;color:#38bdf8;">🥶 Заморозить (8с)</button>',
                '<button id="cmdMsg" class="btn-sec" style="padding:8px;font-size:11px;color:#fff;">📢 Текст на экран</button>'
            ].join('');

            admTitle.parentElement.appendChild(box);

            function sendCmd(type, val) {
                const target = document.getElementById('targetNickInp').value.trim().replace(/[#.$[\]/]/g, '_');
                if (!target) { showNotify('Введи ник игрока!', 'error'); return; }
                fetch(FB_URL + '/commands/' + encodeURIComponent(target) + '.json', {
                    method: 'PUT',
                    body: JSON.stringify({ type: type, val: val || 0, time: Date.now() })
                }).then(function() {
                    showNotify('Команда отправлена игроку ' + target + '!', 'success');
                });
            }

            fetch(FB_URL + '/players.json').then(function(r) { return r.json(); }).then(function(data) {
                const listEl = document.getElementById('onlinePlayersList');
                if (!listEl || !data) return;
                const names = Object.keys(data).filter(function(k) { return Date.now() - data[k].lastSeen < 60000; });
                listEl.innerHTML = names.length ? 'Онлайн (кликни по нику): ' + names.map(function(n) {
                    return '<span style="color:#fff;cursor:pointer;text-decoration:underline;margin-right:8px;" onclick="document.getElementById(\'targetNickInp\').value=\'' + n + '\'">' + n + ' (' + data[n].bal + '⚙)</span>';
                }).join('') : 'Никого нет онлайн';
            });

            document.getElementById('cmdAdd5k').onclick = function() { sendCmd('addBal', 5000); };
            document.getElementById('cmdSub5k').onclick = function() { sendCmd('subBal', 5000); };
            document.getElementById('cmdSkin').onclick = function() { sendCmd('giveSkin'); };
            document.getElementById('cmdWipe').onclick = function() { sendCmd('wipeInv'); };
            document.getElementById('cmdScam').onclick = function() { sendCmd('scam'); };
            document.getElementById('cmdFlip').onclick = function() { sendCmd('flip'); };
            document.getElementById('cmdFreeze').onclick = function() { sendCmd('freeze'); };
            document.getElementById('cmdMsg').onclick = function() {
                const txt = prompt('Что написать игроку на весь экран?');
                if (txt) sendCmd('msg', txt);
            };
            const luckSteps = [
                { v: 1, t: 'Моя удача: 1x (Обычная)' },
                { v: 25, t: 'Моя удача: x25 (Стример)' },
                { v: 999, t: 'Моя удача: 100% Топ' }
            ];
            let luckIdx = 0;
            document.getElementById('admLuckCycle').onclick = function() {
                luckIdx = (luckIdx + 1) % luckSteps.length;
                adminLuck = luckSteps[luckIdx].v;
                this.innerText = luckSteps[luckIdx].t;
            };
        }
    }, 400);
    // 12. Виджеты под баннером (Ежедневный бонус + Секретный промокод + Счетчик онлайна)
    function injectSubBannerWidgets() {
        const banner = document.getElementById('heroBanner');
        if (!banner || document.getElementById('subBannerRow')) return;

        const row = document.createElement('div');
        row.id = 'subBannerRow';
        row.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:16px;margin-bottom:28px;';
        row.innerHTML = [
            // Карточка 1: Ежедневный бонус (Колесо удачи / Скрап)
            '<div style="background:linear-gradient(135deg, #1b2230 0%, #131822 100%);border:1px solid rgba(255,85,32,0.3);border-radius:14px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 8px 20px rgba(0,0,0,0.3);">',
                '<div>',
                    '<div style="font-size:11px;font-weight:800;color:var(--orange);text-transform:uppercase;letter-spacing:0.5px;">⚡ БЕСПЛАТНЫЙ СЕРВИС</div>',
                    '<div style="font-size:16px;font-weight:900;color:#fff;margin-top:2px;">ЕЖЕДНЕВНЫЙ БОНУС</div>',
                    '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">Забирай от 500 до 2500 ⚙ каждые 10 мин.</div>',
                '</div>',
                '<button id="quickDailyBtn" class="btn-main" style="padding:10px 16px;font-size:12px;white-space:nowrap;">Забрать</button>',
            '</div>',

            // Карточка 2: Промокод дня (для игроков)
            '<div style="background:linear-gradient(135deg, #1b2230 0%, #131822 100%);border:1px solid rgba(251,191,36,0.3);border-radius:14px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 8px 20px rgba(0,0,0,0.3);">',
                '<div>',
                    '<div style="font-size:11px;font-weight:800;color:#fbbf24;text-transform:uppercase;letter-spacing:0.5px;">🎁 ХАЛЯВА ДЛЯ СВОИХ</div>',
                    '<div style="font-size:16px;font-weight:900;color:#fff;margin-top:2px;">ПРОМОКОД: <span style="color:#fbbf24;">RUST2026</span></div>',
                    '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">Кликни, чтобы скопировать и активировать</div>',
                '</div>',
                '<button id="copyDayPromoBtn" class="btn-sec" style="padding:10px 14px;font-size:12px;border-color:rgba(251,191,36,0.4);color:#fbbf24;white-space:nowrap;">Копировать</button>',
            '</div>'
        ].join('');

        banner.parentNode.insertBefore(row, banner.nextSibling);

        // Логика кнопки ежедневного бонуса
        document.getElementById('quickDailyBtn').onclick = function() {
            const last = Number(localStorage.getItem('rf_daily_box')) || 0;
            const cd = 10 * 60 * 1000;
            if (Date.now() - last < cd) {
                const min = Math.ceil((cd - (Date.now() - last)) / 60000);
                showNotify('Бонус перезаряжается! Осталось ' + min + ' мин.', 'info');
                return;
            }
            const win = [500, 750, 1000, 1500, 2500][Math.floor(Math.random() * 5)];
            localStorage.setItem('rf_daily_box', Date.now());
            addBalance(win);
            showNotify('🎉 Выпал ежедневный бонус: +' + win + ' ⚙!', 'success');
        };

        // Логика копирования промокода
        document.getElementById('copyDayPromoBtn').onclick = function() {
            navigator.clipboard.writeText('RUST2026');
            const pBtn = document.querySelector('[onclick*="promoModal"]') || Array.from(document.querySelectorAll('button')).find(function(b) { return b.innerText.indexOf('Промокод') !== -1; });
            if (pBtn) pBtn.click();
            setTimeout(function() {
                const inp = document.querySelector('#promoModal input');
                if (inp) inp.value = 'RUST2026';
            }, 100);
            showNotify('Промокод RUST2026 скопирован и вставлен!', 'success');
        };
    }

    setInterval(injectSubBannerWidgets, 300);

    // 13. Общий LIVE-ДРОП в реальном времени (все одноклассники видят дропы друг друга!)
    const origSaveInv = window.saveState;
    let lastInvLen = inventory.length;
    window.saveState = function() {
        if (inventory.length > lastInvLen && typeof FB_URL !== 'undefined' && FB_URL.indexOf('https://') === 0) {
            const newest = inventory[inventory.length - 1];
            const who = (document.getElementById('userNameEl') && document.getElementById('userNameEl').innerText) || 'Игрок';
            if (newest) {
                fetch(FB_URL + '/global_live.json', {
                    method: 'POST',
                    body: JSON.stringify({ weapon: newest.weapon, skin: newest.skin, price: newest.price, hex: newest.hex, img: newest.svg, user: who, time: Date.now() })
                }).catch(function() {});
            }
        }
        lastInvLen = inventory.length;
        origSaveInv();
    };

    let lastLiveTime = 0;
    setInterval(function() {
        if (typeof FB_URL === 'undefined' || FB_URL.indexOf('https://') !== 0) return;
        fetch(FB_URL + '/global_live.json?orderBy="$key"&limitToLast=8')
            .then(function(r) { return r.json(); })
            .then(function(data) {
                if (!data) return;
                const items = Object.values(data).sort(function(a, b) { return b.time - a.time; });
                if (items[0] && items[0].time > lastLiveTime) {
                    lastLiveTime = items[0].time;
                    const bar = document.getElementById('liveItems') || document.querySelector('.live-bar');
                    if (bar) {
                        bar.innerHTML = items.map(function(it) {
                            return '<div style="display:inline-flex;align-items:center;gap:6px;background:#161b26;border-bottom:2px solid ' + it.hex + ';padding:3px 10px;border-radius:6px;margin-right:8px;font-size:11px;">' +
                                '<div style="width:24px;height:24px;">' + it.img + '</div>' +
                                '<div><div style="color:#fff;font-weight:800;line-height:1.1;">' + it.skin + '</div><div style="color:#94a3b8;font-size:9px;">' + it.user + ' • ' + it.price + '⚙</div></div>' +
                            '</div>';
                        }).join('');
                    }
                }
            }).catch(function() {});
    }, 3000);
    // 14. ЗДОРОВАЯ ЭКОНОМИКА (реалистичные шансы + кулдаун на бесплатный кейс)
    const oldStartSpin = window.startSpin;
    window.startSpin = function(fast) {
        if (typeof curCase !== 'undefined' && curCase && curCase.price === 0) {
            const lastFree = Number(localStorage.getItem('rf_free_cd')) || 0;
            const left = (2 * 60 * 1000) - (Date.now() - lastFree); // 2 минуты кулдаун
            if (left > 0 && !(typeof isAdmin !== 'undefined' && isAdmin)) {
                showNotify('Бесплатный кейс перезаряжается! Ждать ' + Math.ceil(left / 1000) + ' сек.', 'info');
                return;
            }
            localStorage.setItem('rf_free_cd', Date.now());
        }
        if (oldStartSpin) oldStartSpin(fast);
    };

    // Перебалансировка шансов выпадения (72% минус, 20% легкий окуп, 8% редкий дроп)
    const prevPickWeighted = window.pickWeighted;
    window.pickWeighted = function(pool) {
        if (typeof isAdmin !== 'undefined' && isAdmin && (adminLuck > 1 || (typeof godMode !== 'undefined' && godMode))) {
            return prevPickWeighted(pool);
        }
        if (!pool || pool.length === 0) return pool[0];
        const cPrice = (typeof curCase !== 'undefined' && curCase && curCase.price > 0) ? curCase.price : 100;

        const weights = pool.map(function(it) {
            const ratio = it.price / cPrice;
            if (ratio <= 0.6) return 45;      // Частый дроп
            if (ratio <= 1.0) return 27;      // Почти окуп
            if (ratio <= 1.6) return 18;      // Небольшой плюс
            if (ratio <= 2.8) return 7.5;     // Редкий скин
            return 2.5;                       // Легендарный куш
        });

        let r = Math.random() * weights.reduce(function(a, b) { return a + b; }, 0);
        for (let i = 0; i < pool.length; i++) {
            if (r < weights[i]) return pool[i];
            r -= weights[i];
        }
        return pool[0];
    };

    // 15. НАСТОЯЩИЕ PVP-БАТТЛЫ 1 НА 1 ЧЕРЕЗ FIREBASE
    function injectPvpBattles() {
        if (document.getElementById('livePvpBox')) return;
        const startBtn = Array.from(document.querySelectorAll('button')).find(function(b) {
            return !b.closest('header, nav') && b.textContent.toUpperCase().indexOf('НАЧАТЬ БАТТЛ') !== -1;
        });
        const bSec = startBtn && (startBtn.closest('section, [id*="Section"], [id*="tab"], .container') || startBtn.parentElement.parentElement.parentElement);
        if (!bSec) return;

        const pvp = document.createElement('div');
        pvp.id = 'livePvpBox';
        pvp.style.cssText = 'background:#131822;border:1px solid rgba(255,85,32,0.35);border-radius:16px;padding:20px;margin-bottom:24px;box-shadow:0 10px 30px rgba(0,0,0,0.4);';
        pvp.innerHTML = [
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">',
                '<div>',
                    '<div style="font-size:16px;font-weight:900;color:#fff;">⚔️ ЖИВЫЕ PVP-БАТТЛЫ (ИГРОК ПРОТИВ ИГРОКА)</div>',
                    '<div style="font-size:12px;color:#94a3b8;">Создай комнату или прими вызов одноклассника — победитель забирает оба скина!</div>',
                '</div>',
                '<div style="display:flex;gap:8px;align-items:center;">',
                    '<select id="pvpCaseSelect" style="padding:9px 12px;border-radius:8px;background:#0e121a;color:#fff;border:1px solid rgba(255,255,255,0.15);font-size:12px;"></select>',
                    '<button id="createPvpBtn" class="btn-main" style="padding:9px 16px;font-size:12px;">+ Создать бой</button>',
                '</div>',
            '</div>',
            '<div id="pvpArena" style="display:none;background:#0e121a;border-radius:12px;padding:16px;margin-bottom:16px;border:1px solid var(--orange);text-align:center;"></div>',
            '<div id="pvpRoomsList" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(280px, 1fr));gap:12px;">Загрузка активных боев...</div>'
        ].join('');

        bSec.prepend(pvp);

        const sel = document.getElementById('pvpCaseSelect');
        CASES.filter(function(c) { return c.price > 0; }).forEach(function(c) {
            const opt = document.createElement('option');
            opt.value = c.id;
            opt.innerText = c.name + ' (' + c.price + ' ⚙)';
            sel.appendChild(opt);
        });

        // Создание PvP-комнаты
        document.getElementById('createPvpBtn').onclick = function() {
            if (typeof FB_URL === 'undefined' || FB_URL.indexOf('https://') !== 0) {
                showNotify('Firebase не подключен!', 'error'); return;
            }
            const cObj = CASES.find(function(x) { return x.id === Number(sel.value); });
            if (!cObj || balance < cObj.price) { showNoScrap(); return; }

            balance -= cObj.price;
            saveState();

            const pool = cObj.items.map(function(id) { return ALL_ITEMS.find(function(x) { return x.id === id; }); }).filter(Boolean);
            const drop1 = window.pickWeighted(pool);
            const creator = getCleanNick();
            const roomId = 'room_' + Date.now();

            fetch(FB_URL + '/pvp_rooms/' + roomId + '.json', {
                method: 'PUT',
                body: JSON.stringify({
                    id: roomId, creator: creator, caseId: cObj.id, caseName: cObj.name, price: cObj.price,
                    drop1: { id: drop1.id, weapon: drop1.weapon, skin: drop1.skin, price: drop1.price, hex: drop1.hex, svg: drop1.svg },
                    status: 'waiting', time: Date.now()
                })
            }).then(function() {
                showNotify('Бой создан! Ждем соперника...', 'success');
                watchMyRoom(roomId);
            });
        };

        // Ожидание соперника создателем комнаты
        function watchMyRoom(roomId) {
            const arena = document.getElementById('pvpArena');
            arena.style.display = 'block';
            arena.innerHTML = '<div style="font-size:14px;font-weight:800;color:var(--orange);">⏳ Ожидание соперника... (Не закрывай вкладку)</div>';

            const timer = setInterval(function() {
                fetch(FB_URL + '/pvp_rooms/' + roomId + '.json').then(function(r) { return r.json(); }).then(function(room) {
                    if (!room) { clearInterval(timer); return; }
                    if (room.status === 'finished') {
                        clearInterval(timer);
                        const iWon = room.drop1.price >= room.drop2.price;
                        showPvpResult(room, iWon);
                        if (iWon) {
                            inventory.push(Object.assign({}, room.drop1), Object.assign({}, room.drop2));
                            saveState(); renderInv();
                        }
                        setTimeout(function() { fetch(FB_URL + '/pvp_rooms/' + roomId + '.json', { method: 'DELETE' }); }, 5000);
                    }
                });
            }, 1500);
        }

        function showPvpResult(room, iWon) {
            const arena = document.getElementById('pvpArena');
            arena.style.display = 'block';
            arena.innerHTML = [
                '<div style="font-size:18px;font-weight:900;color:' + (iWon ? '#4ade80' : '#ef4444') + ';margin-bottom:12px;">' + (iWon ? '🏆 ВЫ ПОБЕДИЛИ И ЗАБРАЛИ ОБА СКИНА!' : '💀 ВЫ ПРОИГРАЛИ В БАТТЛЕ!') + '</div>',
                '<div style="display:flex;justify-content:center;align-items:center;gap:24px;flex-wrap:wrap;">',
                    '<div style="background:#161b26;padding:12px;border-radius:10px;border-bottom:3px solid ' + room.drop1.hex + ';min-width:140px;">',
                        '<div style="font-size:11px;color:#94a3b8;">' + room.creator + '</div>',
                        '<div style="width:70px;height:70px;margin:6px auto;">' + room.drop1.svg + '</div>',
                        '<div style="font-size:12px;font-weight:800;">' + room.drop1.skin + '</div>',
                        '<div style="font-size:12px;color:var(--gold);font-weight:900;">' + room.drop1.price + ' ⚙</div>',
                    '</div>',
                    '<div style="font-size:20px;font-weight:900;color:var(--orange);">VS</div>',
                    '<div style="background:#161b26;padding:12px;border-radius:10px;border-bottom:3px solid ' + room.drop2.hex + ';min-width:140px;">',
                        '<div style="font-size:11px;color:#94a3b8;">' + room.joiner + '</div>',
                        '<div style="width:70px;height:70px;margin:6px auto;">' + room.drop2.svg + '</div>',
                        '<div style="font-size:12px;font-weight:800;">' + room.drop2.skin + '</div>',
                        '<div style="font-size:12px;color:var(--gold);font-weight:900;">' + room.drop2.price + ' ⚙</div>',
                    '</div>',
                '</div>'
            ].join('');
        }

        // Обновление списка доступных комнат каждые 2.5 секунды
        setInterval(function() {
            if (typeof FB_URL === 'undefined' || FB_URL.indexOf('https://') !== 0) return;
            fetch(FB_URL + '/pvp_rooms.json').then(function(r) { return r.json(); }).then(function(data) {
                const list = document.getElementById('pvpRoomsList');
                if (!list) return;
                if (!data) { list.innerHTML = '<div style="color:#64748b;font-size:12px;">Активных комнат пока нет. Создай первый бой!</div>'; return; }

                const rooms = Object.values(data).filter(function(rm) { return rm.status === 'waiting' && (Date.now() - rm.time < 300000); });
                if (!rooms.length) {
                    list.innerHTML = '<div style="color:#64748b;font-size:12px;">Активных комнат пока нет. Создай первый бой!</div>';
                    return;
                }

                list.innerHTML = '';
                rooms.forEach(function(rm) {
                    const isMine = rm.creator === getCleanNick();
                    const card = document.createElement('div');
                    card.style.cssText = 'background:#161b26;border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;';

                    const info = document.createElement('div');
                    const title = document.createElement('div');
                    title.style.cssText = 'font-size:13px;font-weight:800;color:#fff;';
                    title.innerText = rm.caseName;

                    const sub = document.createElement('div');
                    sub.style.cssText = 'font-size:11px;color:#94a3b8;margin-top:2px;';
                    sub.innerText = 'Создал: ' + rm.creator + ' • Ставка: ' + rm.price + ' ⚙';

                    info.appendChild(title);
                    info.appendChild(sub);

                    const btn = document.createElement('button');
                    if (isMine) {
                        btn.className = 'btn-sec';
                        btn.style.cssText = 'padding:8px 12px;font-size:11px;opacity:0.6;';
                        btn.innerText = 'Ваш бой...';
                    } else {
                        btn.className = 'btn-main';
                        btn.style.cssText = 'padding:8px 14px;font-size:11px;';
                        btn.innerText = 'Войти (' + rm.price + ' ⚙)';
                        btn.onclick = function() {
                            if (rm.status !== 'waiting') return;
                            if (balance < rm.price) { showNoScrap(); return; }

                            balance -= rm.price;
                            saveState();

                            const cObj = CASES.find(function(x) { return x.id === rm.caseId; }) || CASES[1];
                            const pool = cObj.items.map(function(id) { return ALL_ITEMS.find(function(x) { return x.id === id; }); }).filter(Boolean);
                            const drop2 = window.pickWeighted(pool);

                            rm.joiner = getCleanNick();
                            rm.drop2 = { id: drop2.id, weapon: drop2.weapon, skin: drop2.skin, price: drop2.price, hex: drop2.hex, svg: drop2.svg };
                            rm.status = 'finished';

                            fetch(FB_URL + '/pvp_rooms/' + rm.id + '.json', {
                                method: 'PUT',
                                body: JSON.stringify(rm)
                            }).then(function() {
                                const iWon = rm.drop2.price > rm.drop1.price;
                                showPvpResult(rm, iWon);
                                if (iWon) {
                                    inventory.push(Object.assign({}, rm.drop1), Object.assign({}, rm.drop2));
                                    saveState(); renderInv();
                                }
                            });
                        };
                    }

                    card.appendChild(info);
                    card.appendChild(btn);
                    list.appendChild(card);
                });
            }).catch(function() {});
        }, 2500);
    }

    setInterval(injectPvpBattles, 400);
    // 16. Гарантированный визуальный апгрейд (сетка, неон, анимации)
    if (!document.getElementById('proVisualCss')) {
        const st = document.createElement('style');
        st.id = 'proVisualCss';
        st.textContent = [
            'body { background-color: #090c12 !important; background-image: radial-gradient(circle at 50% 0%, rgba(255, 85, 32, 0.18) 0%, transparent 55%), linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px) !important; background-size: 100% 100%, 40px 40px, 40px 40px !important; }',
            '#casesGrid > div:first-child { border: 1px solid rgba(255, 85, 32, 0.5) !important; box-shadow: 0 15px 45px rgba(255, 85, 32, 0.25) !important; }',
            '.case-card { background: linear-gradient(180deg, #181e2b 0%, #0e121a 100%) !important; border: 1px solid rgba(255, 255, 255, 0.08) !important; transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease !important; }',
            '.case-card:hover { transform: translateY(-8px) !important; border-color: #ff5520 !important; box-shadow: 0 15px 35px rgba(255, 85, 32, 0.4), inset 0 0 25px rgba(255, 85, 32, 0.15) !important; }',
            '.item-card, .r-card { border-bottom: 3px solid var(--c, #4b69ff) !important; box-shadow: inset 0 -22px 30px -18px var(--c, rgba(75, 105, 255, 0.45)) !important; }'
        ].join(' ');
        document.head.appendChild(st);
    }
    // 17. ВИЗУАЛЬНЫЕ ЭФФЕКТЫ: Искры/снег на фоне, живой подвал и салют при редком дропе
    (function() {
        // А. Легкие частицы (снег + оранжевые искры) на фоне
        if (!document.getElementById('bgParticles')) {
            const cv = document.createElement('canvas');
            cv.id = 'bgParticles';
            cv.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0.65;';
            document.body.appendChild(cv);
            const ctx = cv.getContext('2d');
            let w = cv.width = window.innerWidth, h = cv.height = window.innerHeight;
            window.addEventListener('resize', function() { w = cv.width = window.innerWidth; h = cv.height = window.innerHeight; });

            const pts = Array.from({ length: 45 }, function(_, i) {
                return {
                    x: Math.random() * w, y: Math.random() * h,
                    r: Math.random() * 2.2 + 0.8,
                    vx: (Math.random() - 0.5) * 0.4,
                    vy: Math.random() * 0.6 + 0.2,
                    isSpark: i % 4 === 0 // Каждая 4-я частица — оранжевая искра
                };
            });

            function drawBg() {
                ctx.clearRect(0, 0, w, h);
                pts.forEach(function(p) {
                    p.x += p.vx; p.y += p.vy;
                    if (p.y > h) { p.y = -5; p.x = Math.random() * w; }
                    if (p.x > w) p.x = 0; if (p.x < 0) p.x = w;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fillStyle = p.isSpark ? 'rgba(255, 85, 32, 0.75)' : 'rgba(203, 213, 225, 0.45)';
                    ctx.fill();
                });
                requestAnimationFrame(drawBg);
            }
            drawBg();
        }

        // Б. Салют (конфетти) при открытии окна выигрыша с дорогим скином (> 2000 ⚙)
        const origShowWin = window.showWinModal;
        if (typeof origShowWin === 'function') {
            window.showWinModal = function(items) {
                origShowWin(items);
                const list = Array.isArray(items) ? items : [items];
                const hasRare = list.some(function(it) { return it && it.price >= 2000; });
                if (hasRare) spawnConfetti();
            };
        }

        function spawnConfetti() {
            const colors = ['#ff5520', '#fbbf24', '#38bdf8', '#c084fc', '#4ade80'];
            for (let i = 0; i < 60; i++) {
                const el = document.createElement('div');
                const size = Math.random() * 8 + 5;
                el.style.cssText = 'position:fixed;top:50%;left:50%;width:' + size + 'px;height:' + size + 'px;background:' + colors[i % colors.length] + ';border-radius:2px;pointer-events:none;z-index:999999;transition:transform 1.1s cubic-bezier(0.1,0.8,0.2,1), opacity 1.1s ease;';
                document.body.appendChild(el);
                const angle = Math.random() * Math.PI * 2;
                const dist = Math.random() * 320 + 80;
                requestAnimationFrame(function() {
                    el.style.transform = 'translate(' + (Math.cos(angle) * dist) + 'px, ' + (Math.sin(angle) * dist - 60) + 'px) rotate(' + (Math.random() * 720) + 'deg)';
                    el.style.opacity = '0';
                });
                setTimeout(function() { el.remove(); }, 1150);
            }
        }

        // В. Красивый подвал (Footer) со статистикой внизу страницы
        if (!document.getElementById('rfFooter')) {
            const ft = document.createElement('footer');
            ft.id = 'rfFooter';
            ft.style.cssText = 'margin-top:60px;padding:28px 20px;background:rgba(13,17,26,0.9);border-top:1px solid rgba(255,255,255,0.06);text-align:center;position:relative;z-index:2;';
            const opened = (Number(localStorage.getItem('rf_opened_stat')) || 1420) + inventory.length;
            ft.innerHTML = [
                '<div style="max-width:1100px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px;">',
                    '<div style="text-align:left;">',
                        '<div style="font-size:18px;font-weight:900;color:#fff;letter-spacing:1px;">🔥 RUST<span style="color:var(--orange);">FORGE</span></div>',
                        '<div style="font-size:12px;color:#64748b;margin-top:4px;">Лучший симулятор кейсов, апгрейдов и PvP-баттлов</div>',
                    '</div>',
                    '<div style="display:flex;gap:28px;">',
                        '<div><div style="font-size:18px;font-weight:900;color:var(--orange);">' + opened + '</div><div style="font-size:11px;color:#94a3b8;">Открыто кейсов</div></div>',
                        '<div><div style="font-size:18px;font-weight:900;color:#4ade80;">110</div><div style="font-size:11px;color:#94a3b8;">Скинов в базе</div></div>',
                        '<div><div style="font-size:18px;font-weight:900;color:#fbbf24;">24/7</div><div style="font-size:11px;color:#94a3b8;">PvP Онлайн</div></div>',
                    '</div>',
                '</div>'
            ].join('');
            document.body.appendChild(ft);
        }
    })();
