let gold = parseInt(localStorage.getItem('userGold')) || 0;


const input = document.getElementById('todo-input');
const button = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const timeInput = document.getElementById('todo-time');

// Game elements
const charImg = document.getElementById('char-img');
const charSpeech = document.getElementById('char-speech');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const gameZone = document.getElementById('game-zone')
const charBox = document.getElementById('char-box');

const goldCountText = document.getElementById('gold-count');
updateGoldDisplay();

// function agression tors
function updateGameStatus(totalTasks) {
    if (totalTasks > 0) {
        progressBar.style.width = '0%';
        progressText.textContent = '0% (Ярость)';

        charImg.src = 'images/tors-death2.png'
        charSpeech.textContent = 'Аскелад забрал его жизнь... Ты обещал стать сильнее, но сейчас ты просто ленишься?! Вспомни, ради чего ты здесь! Выполни свои квесты!';

        gameZone.classList.add('failed');
    } else {
        progressBar.style.width = '100%'
        progressText.textContent = '100% (Покой)';

        charImg.src = 'images/tors-alive2.png';
        charSpeech.textContent = 'Прекраснная работа, Торфинн. Ты одолел свои слабости. У истинного воина нет врагов... отдыхай, пока не придут новые битвы.'

        gameZone.classList.remove('failed');
    }
}

function triggerTalkAnimation() {
    charBox.classList.add('talking');
    setTimeout(() => {
        charBox.classList.remove('talking');
    }, 1200);
}

async function loadTodos() {
    const response = await fetch('/api/todos');
    const todos = await response.json();

    list.innerHTML = '';

    todos.forEach(todo => {
        const li = document.createElement('li');
        const textSpan = document.createElement('span');
        textSpan.textContent = `${todo.text} (⏳ ${todo.time || 15} мин)`;

        const deleteBtn = document.createElement('button')
        deleteBtn.textContent = 'Выполнено';
        deleteBtn.className = 'delete-btn';

        deleteBtn.addEventListener('click', async () => {
            await fetch(`/api/todos/${todo.id}`, {
                method: `DELETE`
        });

        const minutes = todo.time || 15;
        const reward = minutes * 2;
        gold += reward;

        localStorage.setItem('userGold', gold);
        updateGoldDisplay();

        triggerTalkAnimation();
        loadTodos();
    });

    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    list.appendChild(li);
});

updateGameStatus(todos.length);
}

async function addTask() {
    const text = input.value.trim();
    const time = parseInt(timeInput.value) || 15;

    if (text === '') {
        alert('Квест не может быть пустым, воин!');
        return;
    }

    await fetch('/api/todos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: text, time: time})
    });

    input.value = '';
    timeInput.value = '';
    triggerTalkAnimation();
    loadTodos();
}

button.addEventListener('click', addTask);

function buyReward(cost, rewardName) {
    if (gold >= cost) {
        gold -= cost

        localStorage.setItem('userGold', gold);

        updateGoldDisplay();

        alert (`🎉 Куплено: "${rewardName}"! Заслуженный отдых воина!`);
    } else {
        alert (`❌ Недостаточно монет! Тебе нужно ещё ${cost - gold} 🪙`);
    }
}

function updateGoldDisplay() {
    goldCountText.textContent = gold;
}
loadTodos();