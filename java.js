// Ország-kvíz adatok
let questions = [];
let currentQuestion = 0;
let answeredCorrectly = false;

async function fetchQuestions() {
    const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags');
    const data = await res.json();
    const validCountries = data.filter(c => c.capital && c.capital.length > 0 && c.flags && c.flags.png);
    const selected = [];
    while (selected.length < 10 && validCountries.length > 0) {
        const idx = Math.floor(Math.random() * validCountries.length);
        selected.push(validCountries.splice(idx, 1)[0]);
    }
    questions = selected.map(country => {
        let capitals = [country.capital[0]];
        let others = validCountries.filter(c => c.capital && c.capital[0] !== country.capital[0]);
        for (let i = 0; i < 4 && others.length > 0; i++) {
            const idx = Math.floor(Math.random() * others.length);
            capitals.push(others.splice(idx, 1)[0].capital[0]);
         }
        capitals = capitals.sort(() => Math.random() - 0.5);
        return {
            flag: country.flags.png,
            capitals,
            answer: country.capital[0],
            countryName: country.name.common
        };
    });
    renderQuestion();
}

function renderQuestion() {
    if (questions.length === 0) return;
    const q = questions[currentQuestion];
    document.getElementById('flag').src = q.flag;
    document.getElementById('country-name').textContent = q.countryName;
    const options = document.getElementById('options');
    options.innerHTML = '';
    q.capitals.forEach(capital => {
        const btn = document.createElement('button');
        btn.textContent = capital;
        btn.onclick = () => checkAnswer(capital);
        btn.className = 'option-btn';
        options.appendChild(btn);
    });
    document.getElementById('next').disabled = true;
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        answeredCorrectly = true;
        document.getElementById('next').disabled = false;
    } else {
        answeredCorrectly = false;
        document.getElementById('next').disabled = true;
    }
}

function nextQuestion() {
    if (!answeredCorrectly) return;
    currentQuestion++;
    if (currentQuestion < questions.length) {
        renderQuestion();
        answeredCorrectly = false;
    } else {
        alert('Vége a kvíznek!');
    }
}

window.onload = () => {
    fetchQuestions();
    document.getElementById('next').onclick = nextQuestion;
};