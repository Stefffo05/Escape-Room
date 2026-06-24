// Controlliamo di essere nella pagina di selezione prima di avviare il codice
if(document.querySelector('.char-slot')) {
    
    const slots = document.querySelectorAll('.char-slot');
    const confirmBtn = document.getElementById('confirm-btn');
    const factionMenu = document.getElementById('factionMenu');

    const previewImg = document.getElementById('previewImg');
    const previewRole = document.getElementById('previewRole');
    const previewName = document.getElementById('previewName');

    let currentIndex = -1;
    let activeSelectedSlot = null;
    let onConfirmButton = false;
    let usedKeyboard = false;

    function updateLargePreview(element) {
        if (element) {
            const photoDiv = element.querySelector('.char-photo');
            const computedStyle = window.getComputedStyle(photoDiv);
            previewImg.style.backgroundImage = computedStyle.backgroundImage;
            previewImg.style.opacity = "1";
            previewRole.innerText = element.getAttribute('data-role');
            previewName.innerText = element.getAttribute('data-name');
        } else {
            previewImg.style.opacity = "0";
            previewRole.innerText = "Seleziona";
            previewName.innerText = "Un Eroe";
        }
    }

    function mouseFocus(index) {
        if (onConfirmButton) {
            confirmBtn.classList.remove('focused');
            onConfirmButton = false;
        }
        if (currentIndex !== -1 && slots[currentIndex]) {
            slots[currentIndex].classList.remove('focused');
        }
        currentIndex = index;
        slots[currentIndex].classList.add('focused');
        usedKeyboard = false;
        updateLargePreview(slots[currentIndex]);
    }

    function mouseLeave(index) {
        if (!usedKeyboard && currentIndex === index) {
            slots[currentIndex].classList.remove('focused');
            currentIndex = -1;
            if (!activeSelectedSlot) updateLargePreview(null);
            else updateLargePreview(activeSelectedSlot);
        }
    }

    function clickSlot(element) {
        if (activeSelectedSlot) {
            activeSelectedSlot.classList.remove('active-select');
        }
        activeSelectedSlot = element;
        element.classList.add('active-select');
        updateLargePreview(element);
        factionMenu.classList.add('show');
    }

    function assignFaction(factionName) {
        if (activeSelectedSlot) {
            const badge = activeSelectedSlot.querySelector('.faction-badge');
            badge.innerText = factionName;
            badge.style.display = 'block';

            activeSelectedSlot.classList.remove('active-select');
            activeSelectedSlot.classList.add('assigned');
            activeSelectedSlot = null;

            factionMenu.classList.remove('show');
        }
    }

    // Gestione Tastiera
    document.addEventListener('keydown', function (e) {
        usedKeyboard = true;

        if (currentIndex !== -1 && slots[currentIndex]) {
            slots[currentIndex].classList.remove('focused');
        }
        confirmBtn.classList.remove('focused');

        if (e.key === 'ArrowRight') {
            onConfirmButton = false;
            if (currentIndex < slots.length - 1) currentIndex++;
        }
        else if (e.key === 'ArrowLeft') {
            onConfirmButton = false;
            if (currentIndex > 0) currentIndex--;
            else if (currentIndex === -1) currentIndex = 0;
        }
        else if (e.key === 'ArrowDown') {
            if (currentIndex === -1) currentIndex = 0;
            else if (currentIndex >= 0 && currentIndex <= 3) currentIndex += 4;
            else onConfirmButton = true;
        }
        else if (e.key === 'ArrowUp') {
            if (onConfirmButton) onConfirmButton = false;
            else if (currentIndex >= 4 && currentIndex <= 7) currentIndex -= 4;
        }
        else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (onConfirmButton) {
                confirmBtn.click();
            } else if (currentIndex !== -1) {
                clickSlot(slots[currentIndex]);
            }
        }

        if (onConfirmButton) {
            confirmBtn.classList.add('focused');
        } else if (currentIndex !== -1) {
            slots[currentIndex].classList.add('focused');
            updateLargePreview(slots[currentIndex]);
        }
    });
}

// =========================================
// LOGICA PAGINA 3: STORY TIME (Typewriter)
// =========================================
if(document.getElementById('typewriter-container')) {
    
    // Questo è il testo che l'animatore leggerà. 
    // Il simbolo <br><br> serve per andare a capo e fare una pausa.
    const storyText = "La Compagnia è finalmente formata...<br><br>Il vostro viaggio inizia a Gran Burrone. Lord Elrond vi ha affidato un compito disperato: raggiungere il cratere del Monte Fato.<br><br>Ma le spie dell'Oscuro Signore sono ovunque. Il Passo di Caradhras è bloccato da una tormenta di neve intrisa di magia nera. Non avete altra scelta che prendere la via sotterranea: il buio regno dei Nani.<br><br>Per sopravvivere là sotto non basterà la forza. Gli <span class='type-highlight'>Elfi</span> dovranno decifrare antiche rune, i <span class='type-highlight'>Nani</span> dovranno ricordare le vie della pietra, gli <span class='type-highlight'>Uomini</span> farvi da scudo e gli <span class='type-highlight'>Hobbit</span> usare la loro astuzia.<br><br>Siete pronti ad affrontare le tenebre?";
    
    const container = document.getElementById('typewriter-container');
    const title = document.getElementById('story-title');
    const btn = document.getElementById('btn-to-game');
    
    let i = 0;
    let isTag = false;
    let textHTML = "";

    // Fa apparire il titolo dopo mezzo secondo
    setTimeout(() => {
        title.classList.remove('hidden-fade');
        title.classList.add('show-fade');
        
        // Inizia a scrivere dopo 1.5 secondi
        setTimeout(typeWriter, 1500);
    }, 500);

    function typeWriter() {
        if (i < storyText.length) {
            // Gestione dei tag HTML (per i <br> o gli <span>) così non li stampa a video ma li esegue
            if (storyText.charAt(i) === '<') {
                isTag = true;
            }
            if (isTag) {
                textHTML += storyText.charAt(i);
                if (storyText.charAt(i) === '>') {
                    isTag = false;
                }
            } else {
                textHTML += storyText.charAt(i);
            }
            
            container.innerHTML = textHTML;
            i++;
            
            // Velocità di battitura (40 millisecondi). 
            // Aumenta o diminuisci questo numero per renderlo più lento o più veloce!
            let speed = isTag ? 0 : 40; 
            setTimeout(typeWriter, speed);
        } else {
            // Quando ha finito di scrivere tutto, mostra il bottone per andare a Moria
            setTimeout(() => {
                btn.classList.remove('hidden-fade');
                btn.classList.add('show-fade');
            }, 1000);
        }
    }
}
// =========================================
// LOGICA PAGINA 4: VISUAL NOVEL (DIALOGHI)
// =========================================
if(document.querySelector('.vn-scene')) {
    
    // COPIONE DI ESEMPIO
    const copione = [
        { 
            speaker: "Frodo", 
            testo: "Il passo è bloccato. Dobbiamo davvero passare per le miniere di Moria?", 
            side: "left", 
            img: "url('images/davide.png')" 
        },
        { 
            speaker: "Gimli", 
            testo: "Moria! Le grandi sale dei nani! Sarà una passeggiata, te lo assicuro io, padron Baggins!", 
            side: "right", 
            img: "url('images/donfra.png')" 
        },
        { 
            speaker: "Legolas", 
            testo: "Non siate così precipitosi, Nano. L'oscurità che abita quelle montagne è profonda.", 
            side: "left", 
            img: "url('images/viola.png')" 
        }
    ];

    let rigaCorrente = 0;

    const charLeft = document.getElementById('char-left');
    const charRight = document.getElementById('char-right');
    const imgLeft = document.getElementById('img-left');
    const imgRight = document.getElementById('img-right');
    const speakerName = document.getElementById('speaker-name');
    const dialogueText = document.getElementById('dialogue-text');
    const dialogueBox = document.getElementById('dialogue-box');
    const btnToGame = document.getElementById('btn-to-game');

    window.avanzaDialogo = function() {
        if (rigaCorrente < copione.length) {
            const battuta = copione[rigaCorrente];

            // Aggiorna nome e testo
            speakerName.innerText = battuta.speaker;
            dialogueText.innerHTML = `"${battuta.testo}"`;

            // Anima l'alternanza
            if (battuta.side === "left") {
                // Illumina e mostra sinistra
                imgLeft.style.backgroundImage = battuta.img;
                charLeft.classList.remove('inactive');
                charLeft.classList.add('active');
                
                // Nascondi destra
                charRight.classList.remove('active');
                charRight.classList.add('inactive');

                // Sposta il box di testo a sinistra
                dialogueBox.classList.remove('align-right');
                dialogueBox.classList.add('align-left');
            } else {
                // Illumina e mostra destra
                imgRight.style.backgroundImage = battuta.img;
                charRight.classList.remove('inactive');
                charRight.classList.add('active');
                
                // Nascondi sinistra
                charLeft.classList.remove('active');
                charLeft.classList.add('inactive');

                // Sposta il box di testo a destra
                dialogueBox.classList.remove('align-left');
                dialogueBox.classList.add('align-right');
            }

            rigaCorrente++;
        } else {
            // FINE DIALOGO
            charLeft.style.opacity = "0";
            charRight.style.opacity = "0";
            dialogueBox.style.display = "none";
            
            // Fai comparire il tasto per giocare
            btnToGame.style.display = "inline-block";
        }
    };

    // Forza l'avvio immediato della prima battuta appena si apre la pagina
    avanzaDialogo();
}