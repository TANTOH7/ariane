const reponse1 = "ariane"; // Sa date d'anniversaire ou votre rencontre
const reponse2 = "arnold"; // Le surnom qu'elle connaît
const reponse3 = "amour"; // Le mot final

// Ton message de pardon/amour corrigé
const monMessage = "Accès accordé... 🔓 Tu as ouvert le coffre, mais pour être honnête, c'est toi qui as trouvé la clé de mon attention depuis le premier message. Je voulais te faire plaisir avec quelque chose d'unique, fait sur mesure pour toi. Chaque fleur qui défile sur ton écran représente un point positif que je découvre chez toi au fil de nos discussions. J'espère que ce petit moment virtuel te donnera envie de continuer à écrire notre histoire... au moins jusqu'au prochain niveau. 🌹💖";

function checkLevel1() {
    const val = document.getElementById('input-date').value;
    if(val === reponse1) {
        document.getElementById('level1').classList.add('hidden');
        document.getElementById('level2').classList.remove('hidden');
        document.getElementById('step1').classList.add('done');
        document.getElementById('step2').classList.add('active');
    } else {
        alert("Code incorrect ! Réessaie mon amour.");
    }
}

function checkLevel2() {
    const val = document.getElementById('input-secret').value.toLowerCase().trim();
    if(val === reponse2) {
        document.getElementById('level2').classList.add('hidden');
        document.getElementById('level3').classList.remove('hidden');
        document.getElementById('step2').classList.add('done');
        document.getElementById('step3').classList.add('active');
    } else {
        alert("Ce n'est pas le bon secret...");
    }
}

function checkLevel3() {
    const val = document.getElementById('input-future').value.toLowerCase().trim();
    if(val === reponse3) {
        openVault();
    } else {
        alert("Presque ! Réfléchis bien...");
    }
}

function openVault() {
    document.getElementById('level3').classList.add('hidden');
    document.getElementById('main-title').classList.add('hidden');
    document.getElementById('reward').classList.remove('hidden');
    document.getElementById('step3').classList.add('done');
    
    // Lancer la musique
    const music = document.getElementById('bday-music');
    music.play();

    // Effet machine à écrire pour le message
    let i = 0;
    const textZone = document.getElementById('final-text');
    function type() {
        if (i < monMessage.length) {
            textZone.innerHTML += monMessage.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    type();

    // Pluie de fleurs
    setInterval(createFlower, 300);
}

function createFlower() {
    const flowers = ['🌹', '🌸', '🌷', '🌺', '✨'];
    const f = document.createElement('div');
    f.className = 'flower';
    f.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
    f.style.left = Math.random() * 100 + 'vw';
    f.style.fontSize = Math.random() * 20 + 20 + 'px';
    f.style.animationDuration = Math.random() * 3 + 2 + 's';
    document.getElementById('rain-container').appendChild(f);
    
    setTimeout(() => { f.remove(); }, 5000);
}