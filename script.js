let joueur = document.getElementById("bleu");
let ennemi = document.getElementById("rouge");
let explosif = document.getElementById("explosif");
let explosif2 = document.getElementById("explosif2");
let scoreHTML = document.getElementById("score");
let viesHTML = document.getElementById("vies");
let messageHTML = document.getElementById("message");
let niveauHTML = document.getElementById("niveauAffiche");

let bouton_gauche = document.getElementById("g");
let bouton_droite = document.getElementById("d");
let btnRejouer = document.getElementById("rejouer");
let btnMusic = document.getElementById("btnMusic");
let audioMusic = document.getElementById("music");

let positionJoueur = 175;  
let ennemiX = 175;
let ennemiY = 0;
let explosifX = 50;
let explosifY = 0;
let exp2X = 250;
let exp2Y = -100; 
let score = 0;
let vies = 3;
let vitesse = 5;
let jeuActif = true;
let modeEnfer = false;

// Touches (avec détection Ctrl)
function deplacerJoueurClavier(event) {
    // Si Ctrl est appuié, on avance de 40px, sinon de 20px
    let pas = event.ctrlKey ? 40 : 20;

    if (event.keyCode == 39) {
        deplacerDroite(pas);
    } else if (event.keyCode == 37) {
        deplacerGauche(pas);
    }
}

function deplacerDroite(pas) {
    if (jeuActif) {
        positionJoueur += pas;
        // Empêcher de sortir par la droite (max 360px car le bleu fait 40px)
        if (positionJoueur > 360) { positionJoueur = 360; }
        joueur.style.left = positionJoueur + "px";
    }
}

function deplacerGauche(pas) {
    if (jeuActif) {
        positionJoueur -= pas;
        // Empêcher de sortir par la gauche
        if (positionJoueur < 0) { positionJoueur = 0; }
        joueur.style.left = positionJoueur + "px";
    }
}

function verifierNiveauEtFin() {
    // Mode ENFER (Score >= 30)
    if (score >= 30) {
        if (!modeEnfer) { 
            modeEnfer = true;
            vies = 1; 
            viesHTML.innerHTML = vies;
            explosif2.style.display = "block";
        }
        vitesse = 15;
        niveauHTML.innerHTML = "ENFER 🔥";
        niveauHTML.style.color = "red";
    } 
    else if (score >= 15) {
        vitesse = 12;
        niveauHTML.innerHTML = "3 (Expert)";
    } 
    else if (score >= 5) {
        vitesse = 8;
        niveauHTML.innerHTML = "2 (Moyen)";
    }

    // Victoire finale
    if (score >= 35) {
        jeuActif = false;
        messageHTML.innerHTML = "SURVIVANT DE L'ENFER !";
        messageHTML.style.color = "orange";
    }

    // Défaite
    if (vies <= 0 || score <= -5) {
        jeuActif = false;
        messageHTML.innerHTML = "GAME OVER !";
        messageHTML.style.color = "red";
    }
}

function descendreObjets() {
    if (jeuActif) {
        // Ennemi
        ennemiY += vitesse;
        if (ennemiY >= 380) {
            if (Math.abs(ennemiX - positionJoueur) <= 40) { score += 1; } 
            else { score -= 1; }
            ennemiX = Math.floor(Math.random() * 350);
            ennemiY = 0;
            scoreHTML.innerHTML = score;
            verifierNiveauEtFin();
        }
        ennemi.style.top = ennemiY + "px";
        ennemi.style.left = ennemiX + "px";

        // Bombe 1
        explosifY += (vitesse + 1);
        if (explosifY >= 380) {
            if (Math.abs(explosifX - positionJoueur) <= 40) {
                vies -= 1;
                viesHTML.innerHTML = vies;
                verifierNiveauEtFin();
            }
            explosifX = Math.floor(Math.random() * 350);
            explosifY = 0;
        }
        explosif.style.top = explosifY + "px";
        explosif.style.left = explosifX + "px";

        // Bombe 2 (qque en mode Enfer)
        if (modeEnfer) {
            exp2Y += (vitesse + 2);
            if (exp2Y >= 380) {
                if (Math.abs(exp2X - positionJoueur) <= 40) {
                    vies -= 1;
                    viesHTML.innerHTML = vies;
                    verifierNiveauEtFin();
                }
                exp2X = Math.floor(Math.random() * 350);
                exp2Y = 0;
            }
            explosif2.style.top = exp2Y + "px";
            explosif2.style.left = exp2X + "px";
        }
    }
}

function rejouer() {
    score = 0;
    vies = 3;
    vitesse = 5;
    jeuActif = true;
    modeEnfer = false;
    positionJoueur = 175;
    ennemiY = 0;
    explosifY = 0;
    exp2Y = -100;
    joueur.style.left = positionJoueur + "px";
    explosif2.style.display = "none";
    scoreHTML.innerHTML = score;
    viesHTML.innerHTML = vies;
    niveauHTML.innerHTML = "1";
    niveauHTML.style.color = "black";
    messageHTML.innerHTML = "";
}

function startMusic() { audioMusic.play(); }

// Ecouteurs d'événements
bouton_gauche.onclick = function() { deplacerGauche(20); };
bouton_droite.onclick = function() { deplacerDroite(20); };
btnRejouer.onclick = rejouer;
btnMusic.onclick = startMusic;
document.onkeydown = deplacerJoueurClavier;

setInterval(descendreObjets, 30);