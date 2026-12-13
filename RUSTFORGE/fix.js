(function() {
    const ITEMS_1 = [
        { id: 1, weapon: 'Crossbow', skin: 'Notebook', price: 180, hex: '#4b69ff', img: 'images (1).jpg' },
        { id: 2, weapon: 'Crossbow', skin: 'Quarantine', price: 240, hex: '#4b69ff', img: 'images (2).jpg' },
        { id: 3, weapon: 'Crossbow', skin: 'Cold Hunter', price: 390, hex: '#8847ff', img: 'Без названия.jpg' },
        { id: 4, weapon: 'Crossbow', skin: 'Engraved', price: 480, hex: '#8847ff', img: 'images (3).jpg' },
        { id: 5, weapon: 'Bow', skin: 'Legacy Bow', price: 950, hex: '#d32ce6', img: 'images (4).jpg' },
        { id: 6, weapon: 'Crossbow', skin: 'Victoria', price: 1560, hex: '#eb4b4b', img: 'images (5).jpg' },
        { id: 7, weapon: 'Crossbow', skin: 'Gold Spirit', price: 2350, hex: '#eb4b4b', img: 'images (6).jpg' },
        { id: 8, weapon: 'Thompson', skin: 'Blackout', price: 340, hex: '#4b69ff', img: '43101_small.jpg' },
        { id: 9, weapon: 'Thompson', skin: 'Whiteout', price: 690, hex: '#8847ff', img: 'images (431).jpg' },
        { id: 10, weapon: 'Thompson', skin: 'Phantom', price: 1150, hex: '#d32ce6', img: '41401_small.jpg' },
        { id: 11, weapon: 'Thompson', skin: 'Glacier', price: 1690, hex: '#eb4b4b', img: 'ima34ges.jpg' },
        { id: 48, weapon: 'Thompson', skin: 'Toxic', price: 2290, hex: '#fbbf24', img: 'images (200).jpg' },
        { id: 12, weapon: 'MP5A4', skin: 'Blackout', price: 490, hex: '#4b69ff', img: '111.jpg' },
        { id: 13, weapon: 'MP5A4', skin: 'Tactical', price: 850, hex: '#8847ff', img: 'images (22).jpg' },
        { id: 14, weapon: 'MP5A4', skin: 'No Mercy', price: 1290, hex: '#8847ff', img: '34303_small.jpg' },
        { id: 15, weapon: 'MP5A4', skin: 'Neon Strike', price: 1750, hex: '#d32ce6', img: 'images (25).jpg' },
        { id: 16, weapon: 'MP5A4', skin: 'From Hell', price: 2350, hex: '#eb4b4b', img: '1111.jpg' },
        { id: 49, weapon: 'MP5A4', skin: 'Tempered', price: 3100, hex: '#fbbf24', img: '11111.jpg' },
        { id: 17, weapon: 'SAR', skin: 'Blackout', price: 580, hex: '#4b69ff', img: 'images (2).png' },
        { id: 18, weapon: 'SAR', skin: 'Crimson', price: 1150, hex: '#8847ff', img: '40000_small.jpg' },
        { id: 19, weapon: 'SAR', skin: 'Phantom', price: 1890, hex: '#d32ce6', img: '45305_small.jpg' },
        { id: 20, weapon: 'SAR', skin: 'Frostbite', price: 2800, hex: '#eb4b4b', img: 'images (11).jpg' }
    ];
    const ITEMS_2 = [
        { id: 21, weapon: 'Bolt Rifle', skin: 'Rustic', price: 890, hex: '#4b69ff', img: 'images (111).jpg' },
        { id: 22, weapon: 'Bolt Rifle', skin: 'Tactical', price: 1350, hex: '#8847ff', img: '70604_small.jpg' },
        { id: 23, weapon: 'Bolt Rifle', skin: 'Phantom', price: 1950, hex: '#d32ce6', img: 'images (211).jpg' },
        { id: 24, weapon: 'Bolt Rifle', skin: 'Hyper', price: 2590, hex: '#d32ce6', img: '68200_small.jpg' },
        { id: 50, weapon: 'Bolt Rifle', skin: 'Tempered', price: 3290, hex: '#eb4b4b', img: 'images.png' },
        { id: 51, weapon: 'Bolt Rifle', skin: 'Glacier', price: 4100, hex: '#fbbf24', img: 'images1.jpg' },
        { id: 25, weapon: 'LR-300', skin: 'Blackout', price: 1290, hex: '#8847ff', img: 'images (23).jpg' },
        { id: 26, weapon: 'LR-300', skin: 'Frost', price: 1850, hex: '#d32ce6', img: 'images (13).jpg' },
        { id: 27, weapon: 'LR-300', skin: 'Whiteout', price: 2450, hex: '#eb4b4b', img: 'images (91).jpg' },
        { id: 28, weapon: 'LR-300', skin: 'Toxic', price: 3290, hex: '#eb4b4b', img: 'images (100).jpg' },
        { id: 47, weapon: 'LR-300', skin: 'Hyper', price: 4400, hex: '#fbbf24', img: 'images (117).jpg' },
        { id: 29, weapon: 'M249', skin: 'SpecOps', price: 1850, hex: '#d32ce6', img: 'images (12).jpg' },
        { id: 30, weapon: 'M249', skin: 'Frostbite', price: 3290, hex: '#eb4b4b', img: 'images (11).jpg' },
        { id: 31, weapon: 'M249', skin: 'Hyper', price: 4900, hex: '#fbbf24', img: '67002_small.jpg' },
        { id: 33, weapon: 'AK-47', skin: 'Tempered', price: 3500, hex: '#d32ce6', img: 'images (8).jpg' },
        { id: 35, weapon: 'AK-47', skin: 'Alien Red', price: 6800, hex: '#eb4b4b', img: 'images.jpg' },
        { id: 36, weapon: 'AK-47', skin: 'Neon Strike', price: 7900, hex: '#eb4b4b', img: '10138_small.jpg' },
        { id: 37, weapon: 'AK-47', skin: 'Crimson', price: 9200, hex: '#eb4b4b', img: '26011_small.jpg' },
        { id: 38, weapon: 'AK-47', skin: 'Sandstorm', price: 11500, hex: '#fbbf24', img: '29406_small.jpg' },
        { id: 46, weapon: 'AK-47', skin: 'Whiteout', price: 14200, hex: '#fbbf24', img: '33107_small.jpg' },
        { id: 39, weapon: 'Double Door', skin: 'From Hell', price: 4200, hex: '#eb4b4b', img: 'images (9).jpg' },
        { id: 40, weapon: 'Дверь МВК', skin: 'Demon Gate', price: 5100, hex: '#eb4b4b', img: '39506_small.jpg' },
        { id: 41, weapon: 'C4 Взрывчатка', skin: 'Raid Pack', price: 5800, hex: '#eb4b4b', img: '41401_small.jpg' },
        { id: 42, weapon: 'Rocket Launcher', skin: 'Glory', price: 7800, hex: '#fbbf24', img: 'images (11).jpg' },
        { id: 43, weapon: 'МВК Нагрудник', skin: 'Blackout', price: 6400, hex: '#eb4b4b', img: 'images (20).jpg' },
        { id: 44, weapon: 'МВК Маска', skin: 'Big Grin', price: 34900, hex: '#fbbf24', img: 'images (10).jpg' }
    ];
    const ITEMS_3 = [
        { id: 52, weapon: 'Eoka', skin: 'Rustic', price: 420, hex: '#4b69ff', img: 'images (18).jpg' },
        { id: 53, weapon: 'Python', skin: 'Engraved', price: 1150, hex: '#8847ff', img: 'images (14).jpg' },
        { id: 54, weapon: 'Pump Shotgun', skin: 'Blackout', price: 1890, hex: '#d32ce6', img: 'images (16).jpg' },
        { id: 55, weapon: 'Grenade Launcher', skin: 'Military', price: 3200, hex: '#eb4b4b', img: 'images (15).jpg' },
        { id: 56, weapon: 'Rocket Launcher', skin: 'No Mercy', price: 5400, hex: '#fbbf24', img: 'images (17).jpg' },
        { id: 57, weapon: 'Штаны', skin: 'Blackout', price: 650, hex: '#4b69ff', img: 'images (21).jpg' },
        { id: 58, weapon: 'SMG', skin: 'Blackout', price: 1150, hex: '#8847ff', img: 'images (25).jpg' },
        { id: 59, weapon: 'MP5A4', skin: 'Blackout', price: 1690, hex: '#8847ff', img: 'images (22).jpg' },
        { id: 60, weapon: 'LR-300', skin: 'Blackout', price: 2450, hex: '#d32ce6', img: 'images (23).jpg' },
        { id: 61, weapon: 'Bolt Rifle', skin: 'Blackout', price: 3290, hex: '#d32ce6', img: 'images (24).jpg' },
        { id: 62, weapon: 'МВК Нагрудник', skin: 'Blackout', price: 4800, hex: '#eb4b4b', img: 'images (20).jpg' },
        { id: 63, weapon: 'МВК Маска', skin: 'Blackout', price: 6900, hex: '#fbbf24', img: 'images (19).jpg' },
        { id: 64, weapon: 'Перчатки', skin: 'Phantom', price: 420, hex: '#4b69ff', img: '44709_small.jpg' },
        { id: 65, weapon: 'Ботинки', skin: 'Phantom', price: 590, hex: '#4b69ff', img: '46101_small.jpg' },
        { id: 66, weapon: 'Шлем', skin: 'Phantom', price: 890, hex: '#8847ff', img: '44707_small.jpg' },
        { id: 67, weapon: 'Нагрудник', skin: 'Phantom', price: 1250, hex: '#8847ff', img: '44708_small.jpg' },
        { id: 68, weapon: 'Дверь', skin: 'Phantom', price: 1590, hex: '#8847ff', img: '47800_small.jpg' },
        { id: 69, weapon: 'SAR', skin: 'Phantom', price: 1950, hex: '#d32ce6', img: '45305_small.jpg' },
        { id: 70, weapon: 'LR-300', skin: 'Phantom', price: 2390, hex: '#d32ce6', img: '49903_small.jpg' },
        { id: 71, weapon: 'Bolt Rifle', skin: 'Phantom', price: 2890, hex: '#d32ce6', img: '70604_small.jpg' },
        { id: 72, weapon: 'Sniper Rifle', skin: 'Phantom', price: 3450, hex: '#eb4b4b', img: '68200_small.jpg' },
        { id: 73, weapon: 'SMG', skin: 'Phantom', price: 3950, hex: '#eb4b4b', img: '11111.jpg' },
        { id: 74, weapon: 'M249', skin: 'Phantom', price: 4600, hex: '#eb4b4b', img: '67002_small.jpg' },
        { id: 75, weapon: 'AK-47', skin: 'Phantom', price: 5400, hex: '#eb4b4b', img: '20083_small.jpg' },
        { id: 76, weapon: 'МВК Маска', skin: 'Phantom', price: 6800, hex: '#fbbf24', img: '20082_small.jpg' },
        { id: 77, weapon: 'AK-47 (Neon)', skin: 'Phantom', price: 8500, hex: '#fbbf24', img: '10138_small.jpg' },
        { id: 78, weapon: 'Томпсон', skin: 'Phantom', price: 10900, hex: '#fbbf24', img: '41401_small.jpg' }
    ];
    const ITEMS_4 = [
        { id: 79, weapon: 'Ящик', skin: 'Tempered', price: 650, hex: '#4b69ff', img: '53507_small.jpg' },
        { id: 80, weapon: 'Питон', skin: 'Tempered', price: 1120, hex: '#8847ff', img: '36804_small.jpg' },
        { id: 81, weapon: 'Нагрудник', skin: 'Tempered', price: 1590, hex: '#8847ff', img: '39303_small.jpg' },
        { id: 82, weapon: 'Килт', skin: 'Tempered', price: 1980, hex: '#d32ce6', img: '39304_small.jpg' },
        { id: 83, weapon: 'Томпсон', skin: 'Tempered', price: 2450, hex: '#d32ce6', img: 'images (431).jpg' },
        { id: 84, weapon: 'MP5A4', skin: 'Tempered', price: 2990, hex: '#d32ce6', img: '34303_small.jpg' },
        { id: 85, weapon: 'LR-300', skin: 'Tempered', price: 3650, hex: '#eb4b4b', img: 'images (13).jpg' },
        { id: 86, weapon: 'SAR', skin: 'Tempered', price: 4200, hex: '#eb4b4b', img: 'images (81).jpg' },
        { id: 87, weapon: 'AK-47', skin: 'Tempered', price: 5400, hex: '#fbbf24', img: '33107_small.jpg' },
        { id: 88, weapon: 'МВК Маска', skin: 'Tempered', price: 7800, hex: '#fbbf24', img: '39702_small.jpg' },
        { id: 89, weapon: 'Ботинки', skin: 'Glory', price: 550, hex: '#4b69ff', img: '70801_small.jpg' },
        { id: 90, weapon: 'Штаны', skin: 'Glory', price: 890, hex: '#8847ff', img: '70208_small.jpg' },
        { id: 91, weapon: 'Куртка', skin: 'Glory', price: 1350, hex: '#8847ff', img: '70209_small.jpg' },
        { id: 92, weapon: 'Одиночная дверь', skin: 'Glory', price: 1890, hex: '#d32ce6', img: '60802_small.jpg' },
        { id: 93, weapon: 'Двустволка', skin: 'Glory', price: 2450, hex: '#d32ce6', img: '70816_large.jpg' },
        { id: 94, weapon: 'Двойная дверь', skin: 'Glory', price: 3290, hex: '#eb4b4b', img: 'images (9).jpg' },
        { id: 95, weapon: 'МВК Маска', skin: 'Glory', price: 4800, hex: '#fbbf24', img: '70104_small.jpg' },
        { id: 96, weapon: 'AK-47', skin: 'Glory', price: 7900, hex: '#fbbf24', img: 'images.jpg' },
        { id: 97, weapon: 'Перчатки', skin: 'No Mercy', price: 480, hex: '#4b69ff', img: '67009_small.jpg' },
        { id: 98, weapon: 'Спальник', skin: 'No Mercy', price: 790, hex: '#8847ff', img: '53307_small.jpg' },
        { id: 99, weapon: 'Килт', skin: 'No Mercy', price: 1150, hex: '#8847ff', img: '32707_small.jpg' },
        { id: 100, weapon: 'Нагрудник', skin: 'No Mercy', price: 1690, hex: '#d32ce6', img: '44507_small.jpg' },
        { id: 101, weapon: 'Одиночная дверь', skin: 'No Mercy', price: 2150, hex: '#d32ce6', img: '48904_small.jpg' },
        { id: 102, weapon: 'SAR', skin: 'No Mercy', price: 2890, hex: '#eb4b4b', img: '52600_small.jpg' },
        { id: 103, weapon: 'Болтовка', skin: 'No Mercy', price: 3650, hex: '#eb4b4b', img: '65901_small.jpg' },
        { id: 104, weapon: 'МВК Маска', skin: 'No Mercy', price: 4900, hex: '#fbbf24', img: '44508_small.jpg' },
        { id: 105, weapon: 'AK-47', skin: 'No Mercy', price: 7400, hex: '#fbbf24', img: '29406_small.jpg' },
        { id: 106, weapon: 'Турель', skin: 'From Hell', price: 1450, hex: '#8847ff', img: '69300_small.jpg' },
        { id: 107, weapon: 'Турель (Demon)', skin: 'From Hell', price: 2150, hex: '#d32ce6', img: '69710_small.jpg' },
        { id: 108, weapon: 'SAR', skin: 'From Hell', price: 2990, hex: '#eb4b4b', img: '40000_small.jpg' },
        { id: 109, weapon: 'AK-47', skin: 'From Hell', price: 4850, hex: '#eb4b4b', img: '26011_small.jpg' },
        { id: 110, weapon: 'МВК Маска', skin: 'From Hell', price: 8900, hex: '#fbbf24', img: 'images (10).jpg' }
    ];

    const POOLS = {
        0: '1,2,8', 1: '1,2,3,8,12', 2: '2,3,4,8,12,17', 3: '4,5,9,13,18,21',
        4: '1,2,3,4,5,6,7', 5: '8,9,10,11,48', 6: '12,13,14,15,16,49',
        7: '17,18,19,20', 8: '21,22,23,24,50,51', 9: '25,26,27,28,47',
        10: '29,30,31', 11: '33,35,36,37,38,46', 12: '52,53,54,55,56',
        13: '57,58,59,60,61,62,63', 14: '64,65,66,67,68,69,70,71,72,73,74,75,76,77,78',
        15: '79,80,81,82,83,84,85,86,87,88', 16: '89,90,91,92,93,94,95,96',
        17: '97,98,99,100,101,102,103,104,105', 18: '106,107,108,109,110',
        19: '30,39,40,41,42', 20: '7,20,28,31,37', 21: '6,11,23,35,36,39,41',
        22: '31,35,42,43,44', 23: '31,37,38,42,44,110'
    };

    const PRICES = { 0: 0, 1: 120, 2: 250, 3: 490, 4: 750, 5: 950, 6: 1350, 7: 1650, 8: 2100, 9: 2450, 10: 3200, 11: 5900, 12: 2200, 13: 2600, 14: 3400, 15: 2900, 16: 3100, 17: 2800, 18: 3600, 19: 4800, 20: 5500, 21: 6400, 22: 8500, 23: 11900 };
    const RATIOS = '0.18,0.38,0.65,1.15,1.95,3.5'.split(',').map(Number);

    const ALL = ITEMS_1.concat(ITEMS_2, ITEMS_3, ITEMS_4);
    ALL_ITEMS.length = 0;
    ALL.forEach(function(x) {
        ALL_ITEMS.push({ id: x.id, weapon: x.weapon, skin: x.skin, price: x.price, hex: x.hex, svg: '<img class="skin-render" src="images/' + x.img + '" onerror="this.src=\'images/images.jpg\'">' });
    });

    CASES.forEach(function(c) {
        if (POOLS[c.id]) c.items = POOLS[c.id].split(',').map(Number);
        if (PRICES[c.id] !== undefined) c.price = PRICES[c.id];
        if (c.id === 12) c.svg = '<img class="skin-render" src="images/case_12.png">';
        if (c.price > 0) {
            const list = c.items.map(function(id) { return ALL_ITEMS.find(function(x) { return x.id === id; }); }).filter(Boolean).sort(function(a, b) { return a.price - b.price; });
            list.forEach(function(it, idx) {
                const pos = list.length === 1 ? 3 : Math.round((idx / (list.length - 1)) * 5);
                it.price = Math.max(30, Math.round((c.price * RATIOS[pos]) / 10) * 10);
                if (idx === list.length - 1) it.hex = '#fbbf24';
            });
        }
    });

    const bg = ALL_ITEMS.find(function(x) { return x.id === 44; });
    if (bg) bg.price = 34900;

    window.pickWeighted = function(pool) {
        if (typeof isAdmin !== 'undefined' && isAdmin && typeof godMode !== 'undefined' && godMode) {
            return pool.reduce(function(b, c) { return c.price > b.price ? c : b; }, pool[0]);
        }
        const w = pool.map(function(it) { return 1 / Math.pow(it.price, 1.2); });
        let r = Math.random() * w.reduce(function(a, b) { return a + b; }, 0);
        for (let i = 0; i < pool.length; i++) { if (r < w[i]) return pool[i]; r -= w[i]; }
        return pool[0];
    };

    init();
})();
