const card = document.getElementById('card');
const nameEl = document.getElementById('character-name');
const stats = document.getElementById('stats');
const inventory = document.getElementById('inventory');
const modal = document.getElementById('modal');
const character = document.getElementById('character');

const power = document.getElementById('power');
const speed = document.getElementById('speed');
const intelligence = document.getElementById('intelligence');

const item1 = document.getElementById('item1');
const item2 = document.getElementById('item2');
const item3 = document.getElementById('item3');

const shelly = document.getElementById('shelly');
const colt = document.getElementById('colt');
const spike = document.getElementById('spike');

document.getElementById('stats-btn').onclick = () => {
  stats.classList.remove('hidden');
  inventory.classList.add('hidden');
};

document.getElementById('inventory-btn').onclick = () => {
  stats.classList.add('hidden');
  inventory.classList.remove('hidden');
};

let xp = 0;

document.getElementById('task-btn').onclick = () => {
  xp += 10;
  document.getElementById('xp-count').textContent = xp;
};

document.getElementById('quest-btn').onclick = () => {
  modal.classList.remove('hidden');
};

document.getElementById('close-btn').onclick = () => {
  modal.classList.add('hidden');
};

character.addEventListener('change', () => {
  if (character.value === 'Шелли') {
    nameEl.textContent = 'Шелли';
    card.style.backgroundColor = '#7544b5';

    power.textContent = 12;
    speed.textContent = 8;
    intelligence.textContent = 7;

    item1.textContent = 'Дробовик';
    item2.textContent = 'Патроны';
    item3.textContent = 'Гаджет «Ускоритель»';

    shelly.classList.remove('hidden');
    colt.classList.add('hidden');
    spike.classList.add('hidden');
  } else if (character.value === 'Кольт') {
    nameEl.textContent = 'Кольт';
    card.style.backgroundColor = '#bd4141';

    power.textContent = 10;
    speed.textContent = 12;
    intelligence.textContent = 8;

    item1.textContent = 'Два револьвера';
    item2.textContent = 'Патроны';
    item3.textContent = 'Гаджет «Ускоритель перезарядки»';

    shelly.classList.add('hidden');
    colt.classList.remove('hidden');
    spike.classList.add('hidden');
  } else {
    nameEl.textContent = 'Спайк';
    card.style.backgroundColor = '#387d45';

    power.textContent = 14;
    speed.textContent = 6;
    intelligence.textContent = 10;

    item1.textContent = 'Колючая граната';
    item2.textContent = 'Шипы';
    item3.textContent = 'Гаджет «Кактус жизни»';

    shelly.classList.add('hidden');
    colt.classList.add('hidden');
    spike.classList.remove('hidden');
  }
});
