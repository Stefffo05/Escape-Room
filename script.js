·// --- SELEZIONE PERSONAGGI ---
let selectedCharacters = 0;

function toggleCharacter(element, charName) {
    if (element.classList.contains('selected')) {
        // Deseleziona
        element.classList.remove('selected');
        selectedCharacters--;
    } else {
        // Seleziona (se non abbiamo già raggiunto 4)
        if (selectedCharacters < 4) {
            element.classList.add('selected');
            selectedCharacters++;
        } else {
            alert("Hai già selezionato 4 eroi! Deselezionane uno se vuoi cambiare.");
        }
    }
    
    // Aggiorna il contatore a schermo
    document.getElementById("count").innerText = selectedCharacters;

    // Mostra il pulsante Inizia solo se ne ho scelti 4
    if (selectedCharacters === 4) {
        document.getElementById("start-btn").classList.remove('hidden');
    } else {
        document.getElementById("start-btn").classList.add('hidden');
    }
}

function startGame() {
    nextLevel('selection-screen', 'level-1');
}

// --- FUNZIONI GENERALI ---
function nextLevel(currentId, nextId) {
    document.getElementById(currentId).classList.add('hidden');
    document.getElementById(currentId).classList.remove('active');
    
    document.getElementById(nextId).classList.remove('hidden');
    document.getElementById(nextId).classList.add('active');
}

function toggleClue(clueId) {
    let clueBox = document.getElementById(clueId);
    if (clueBox.classList.contains('hidden')) {
        clueBox.classList.remove('hidden');
    } else {
        clueBox.classList.add('hidden');
    }
}

// --- LIVELLO 1: Le Porte di Moria ---
function checkMoria() {
    let password = document.getElementById("moria-password").value.toLowerCase().trim();
    // La risposta è l'anagramma di LENMOL -> MELLON
    if (password === "mellon") {
        nextLevel('level-1', 'level-2');
    } else {
        document.getElementById("moria-error").classList.remove('hidden');
    }
}

// --- LIVELLO 2: Le Miniere Oscure (Tunnel) ---
function chooseDoor(doorNumber) {
    // La porta giusta è la 2 (Martello e incudine, lavoro del fabbro)
    if (doorNumber === 2) {
        nextLevel('level-2', 'level-3');
    } else {
        let errorMsg = document.getElementById("door-error");
        errorMsg.classList.remove('hidden');
        setTimeout(() => { errorMsg.classList.add('hidden'); }, 6000);
    }
}

// --- LIVELLO 3: Gollum ---
function checkGollum() {
    let ans1 = document.getElementById("gollum-1").value.toLowerCase().trim();
    let ans2 = document.getElementById("gollum-2").value.toLowerCase().trim();
    let ans3 = document.getElementById("gollum-3").value.toLowerCase().trim();
    let ans4 = document.getElementById("gollum-4").value.toLowerCase().trim();

    // Risposte tollerate (cerchiamo le parole chiave per evitare problemi di plurale o articoli)
    let check1 = ans1.includes("montagna");
    let check2 = ans2.includes("uovo") || ans2.includes("uova");
    let check3 = ans3.includes("vento");
    let check4 = ans4.includes("tempo");

    if (check1 && check2 && check3 && check4) {
        nextLevel('level-3', 'level-4');
    } else {
        document.getElementById("gollum-error").classList.remove('hidden');
    }
}

// --- LIVELLO 4: Monte Fato ---
function checkFinal() {
    let code = document.getElementById("final-code").value.trim();
    
    // Spiegazione codice finale:
    // Lettere di MELLON = 6
    // Numero Tunnel = 2
    // Indovinelli = 4
    // Membri originali compagnia (Frodo, Sam, Merry, Pipino, Gandalf, Aragorn, Legolas, Gimli, Boromir) = 9
    // CODICE ESATTO: 6249

    if (code === "6249") {
        nextLevel('level-4', 'level-win');
    } else {
        document.getElementById("final-error").classList.remove('hidden');
    }
}