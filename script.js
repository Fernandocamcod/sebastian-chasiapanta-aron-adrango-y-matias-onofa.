const dict = {
    1: ["SOL", "PAN", "MAR"], 
    2: ["CASA", "LUNA", "RANA"],
    3: ["PERRO", "AVION", "LIBRO"],
    4: ["FRUTAS", "PUERTA", "CIUDAD"],
    5: ["PANTALLA", "GUITARRA", "ESTRELLA"],
    6: ["BOLIGRAFO", "TRABAJOS", "ZAPATO"],
    7: ["ESCALERA", "INVIERNO", "PROYECTO"],
    8: ["TECNOLOGIA", "ASTRONAUTA", "DICCIONARIO"],
    9: ["INTELIGENCIA", "REFRIGERADOR", "ESPECTACULO"],
    10: ["CONSTITUCIONAL", "PARALELEPIPEDO", "ELECTRODOMESTICO"]
};

const timesPerLevel = [0, 180, 150, 120, 100, 80, 60, 45, 30, 20, 15];

let level = 1;
let score = 0;
let timeLeft = 0;
let currentWord = "";
let guessed = [];
let fails = 0;
let timerInterval;

const ctx = document.getElementById("c").getContext("2d");

function startLevel() {
    if (level > 10) return winGame();
    
    fails = 0;
    guessed = [];
    timeLeft = timesPerLevel[level];
    
    const words = dict[level];
    currentWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
    
    document.getElementById("lvlText").innerText = level;
    document.getElementById("msg").innerText = "";
    document.getElementById("actionBtn").style.display = "none";
    
    renderKeys();
    renderWord();
    draw(0);
    
    clearInterval(timerInterval);
    timerInterval = setInterval(tick, 1000);
}

function tick() {
    timeLeft--;
    let m = Math.floor(timeLeft / 60);
    let s = timeLeft % 60;
    document.getElementById("timerText").innerText = `${m}:${s < 10 ? '0' : ''}${s}`;
    
    if (timeLeft <= 0) {
        endLevel(false, "⏰ ¡TIEMPO AGOTADO!");
    }
}

function renderKeys() {
    const kb = document.getElementById("keyboard");
    kb.innerHTML = "";
    "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("").forEach(l => {
        const b = document.createElement("button");
        b.innerText = l;
        b.classList.add("k");
        b.onclick = () => {
            b.disabled = true;
            if(currentWord.includes(l)) {
                guessed.push(l);
                renderWord();
                if(!document.getElementById("wordDisplay").innerText.includes("_")) endLevel(true);
            } else {
                fails++;
                draw(fails);
                if(fails >= 6) endLevel(false, "😵 ¡AHORCADO!");
            }
        };
        kb.appendChild(b);
    });
}

function renderWord() {
    document.getElementById("wordDisplay").innerText = 
        currentWord.split("").map(l => guessed.includes(l) ? l : "_").join(" ");
}

function draw(f) {
    ctx.clearRect(0,0,140,140);
    ctx.strokeStyle = "#FF6600";
    ctx.lineCap = "round";
    ctx.lineWidth = 4;
    
    // Base y horca
    ctx.beginPath();
    ctx.moveTo(20, 130); ctx.lineTo(120, 130);
    ctx.moveTo(40, 130); ctx.lineTo(40, 20);
    ctx.lineTo(90, 20); ctx.lineTo(90, 35);
    ctx.stroke();

    ctx.strokeStyle = "#2D3436";
    if(f > 0) { ctx.beginPath(); ctx.arc(90, 45, 10, 0, Math.PI*2); ctx.stroke(); }
    if(f > 1) { ctx.beginPath(); ctx.moveTo(90, 55); ctx.lineTo(90, 90); ctx.stroke(); }
    if(f > 2) { ctx.beginPath(); ctx.moveTo(90, 65); ctx.lineTo(70, 80); ctx.stroke(); }
    if(f > 3) { ctx.beginPath(); ctx.moveTo(90, 65); ctx.lineTo(110, 80); ctx.stroke(); }
    if(f > 4) { ctx.beginPath(); ctx.moveTo(90, 90); ctx.lineTo(75, 115); ctx.stroke(); }
    if(f > 5) { ctx.beginPath(); ctx.moveTo(90, 90); ctx.lineTo(105, 115); ctx.stroke(); }
}

function endLevel(win, reason) {
    clearInterval(timerInterval);
    const btn = document.getElementById("actionBtn");
    const msg = document.getElementById("msg");
    
    if(win) {
        let bonus = timeLeft * 10;
        score += 100 + bonus;
        document.getElementById("ptsText").innerText = score;
        msg.innerText = `✨ ¡EXCELENTE! +${bonus} bonus`;
        msg.style.color = "var(--exito)";
        level++;
        btn.innerText = "SIGUIENTE NIVEL";
        btn.onclick = startLevel;
    } else {
        msg.innerText = `${reason} Era: ${currentWord}`;
        msg.style.color = "var(--error)";
        btn.innerText = "REINTENTAR JUEGO";
        btn.onclick = () => location.reload();
    }
    btn.style.display = "block";
    document.querySelectorAll(".k").forEach(b => b.disabled = true);
}

function winGame() {
    document.getElementById("wordDisplay").innerText = "🏆 CAMPEÓN 🏆";
    document.getElementById("msg").innerText = "¡Has superado el reto máximo!";
    document.getElementById("keyboard").innerHTML = "";
}

// Inicialización
startLevel();