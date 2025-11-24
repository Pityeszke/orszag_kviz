// Ország-kvíz adatok
let questions = [];
let allCapitals = [];
let current = 0;
let score = 0;

// Lekéri az adatokat az API-ból és előkészíti a kérdéseket
async function fetchQuestions() {
    const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags');
    const data = await res.json();
    // Valódi országok szűrése
    const validCountries = data.filter(c => c.capital && c.capital.length > 0 && c.flags && c.flags.png);
    allCapitals = validCountries.map(c => c.capital[0]);
    const selected = [];
    // Véletlenszerűen kiválaszt 10 országot
    while (selected.length < 10 && validCountries.length > 0) {
        const idx = Math.floor(Math.random() * validCountries.length);
        selected.push(validCountries.splice(idx, 1)[0]);
    }
    questions = selected;
}

// Játék indítása
async function jatek_start_gomb() {
    current = 0;
    score = 0;
    document.getElementById("pontok").textContent = "Pontok: 0";
    document.getElementById("orszag_div").style.display = "block";
    await fetchQuestions();
    showQuestion();
}

// Kérdés megjelenítése
function showQuestion() {
    const country = questions[current];
    document.getElementById("flag").src = country.flags.png;
    document.getElementById("country-name").textContent = country.name.common;

    const options = document.getElementById("options");
    options.innerHTML = "";

    // 1 helyes + 4 véletlen főváros (nem lehet duplikált)
    let capitals = [country.capital[0]];
    while (capitals.length < 5) {
        const rand = allCapitals[Math.floor(Math.random() * allCapitals.length)];
        if (!capitals.includes(rand)) capitals.push(rand);
    }
    capitals = capitals.sort(() => Math.random() - 0.5);

    capitals.forEach(capital => {
        const opt = document.createElement("option");
        opt.value = capital;
        opt.textContent = capital;
        options.appendChild(opt);
    });
}

// Következő kérdés
function nextQuestion() {
    const selected = document.getElementById("options").value;
    if (selected === questions[current].capital[0]) {
        score++;
    }
    current++;
    document.getElementById("pontok").textContent = "Pontok: " + score;
    if (current < questions.length) {
        showQuestion();
    } else {
        alert("Vége! Pontszám: " + score);
        document.getElementById("orszag_div").style.display = "none";
    }
}