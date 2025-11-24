// Ország-kvíz adatok
let questions = [];
let currentQuestion = 0;
let answeredCorrectly = false;
//lekéri az adatokat az API-ból és előkészíti a kérdéseket
async function fetchQuestions() {
    const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags');
    const data = await res.json();
    // valódi országok szűrése
    const validCountries = data.filter(c => c.capital && c.capital.length > 0 && c.flags && c.flags.png);
    const selected = [];
    // véletlenszerűen kiválaszt 10 országot
    while (selected.length < 10 && validCountries.length > 0) {
        const idx = Math.floor(Math.random() * validCountries.length);
        selected.push(validCountries.splice(idx, 1)[0]);
    }
    // kérdések összeállítása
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
// kérdés megjelenítése
function renderQuestion() {
    if (questions.length === 0) return;
    const q = questions[currentQuestion];
    document.getElementById('flag').src = q.flag;
    document.getElementById('country-name').textContent = q.countryName;
    const optionsSelect = document.getElementById('options');
    optionsSelect.innerHTML = '';
    for(let i = 0; i < 5;i++)
        {
            const option = document.createElement('option');
            option.value = q.capitals[i];
            option.textContent = q.capitals[i];
            option.onchange = checkAnswer(option.value);
            optionsSelect.appendChild(option);
        }
}

function checkAnswer(selected) {
    const pontok = document.getElementById('pontok');
    const q = questions[currentQuestion];
    let pontok_szam = 0;
    if (selected === q.answer) {
        pontok_szam++;
        pontok.textContent = "Pontszám: " + pontok_szam;
        answeredCorrectly = true;
    } else {
        answeredCorrectly = false;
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
function jatek_start_gomb() {
    fetchQuestions();
}
