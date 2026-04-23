console.log("hi");

// GLOBAL VARIABLES
let clickable = true; // permet d'éviter plus tard le click sur une carte
//
let currentPairs = 0; // nombres de paires trouvées pour le moment
const maxPairs = 9; // nombres de paires dans le jeu à trouver
//
// gestion de choix de deux cartes 
let cardSelected = 0; // nombre de carte sélectionnées (0, 1 ou 2 en)
let $firstCard; // première carte
let firstCardVal; //nom de la première carte
let $secondCard; //deuxième carte
let secondCardVal; //nom de la seconde carte
//
// gestion du nombre de coup
let wincount = 0;

function cardShuffle($cardsWrapper, $cards){
    console.log("shuffling cards");
    //
    // mélanger $cards
    const $cardsArr = Array.from($cards);
    for(let i = $cardsArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [$cardsArr[i], $cardsArr[j]] = [$cardsArr[j], $cardsArr[i]];
    }
    //après remettre tout $cardWrapper
    $cardsArr.forEach(($card) => {
        $cardsWrapper.appendChild($card);
    })
}


    const $cardsWrapper = document.querySelector("main"); // l'élément
    const $cards = document.querySelectorAll(".card"); // les cartese
    const $cardLeft = document.getElementById('card-left');
    const $cardRight = document.getElementById('card-right');
    const $winpopup = document.getElementById('winpopup');
    const $wincounter = document.getElementById('wincounter');
    const $reload = document.getElementById('reload');
    const $video = document.getElementById("winvideo");

// Audio
    const audios = {
    "Gwen Stacy-Earth 65": document.getElementById("Audio_Gwen"),
    "Pavitr Prabhakar-Earth 50101": document.getElementById("Audio_Pavitr"),
    "Peter Parker-Earth 616": document.getElementById("Audio_Peter"),
    "Peni Parker-Earth 14512": document.getElementById("Audio_Peni"),
    "Peter Porker-Earth 8311": document.getElementById("Audio_Porker"),
    "Peter Parker-Earth 90214": document.getElementById("Audio_Peternoir"),
    "Miles Morales-Earth 1610": document.getElementById("Audio_Miles"),
    "Miguel O'Hara-Earth 2099": document.getElementById("Audio_Miguel"),
    "Hobart Brown-Earth 138": document.getElementById("Audio_Hobart")
    };


// Fonds par paire
    const backgrounds = {
    "Gwen Stacy-Earth 65": "url('src/img/fond_gwen.jpg') center/cover no-repeat",
    "Pavitr Prabhakar-Earth 50101": "url('src/img/fond_pavitr.jpg') center/cover no-repeat",
    "Peter Parker-Earth 616": "url('src/img/fond_peter.jpg') center/cover no-repeat",
    "Peni Parker-Earth 14512": "url('src/img/fond_peni.jpg') center/cover no-repeat",
    "Peter Porker-Earth 8311": "url('src/img/fond_porker.jpg') center/cover no-repeat",
    "Peter Parker-Earth 90214": "url('src/img/fond_peternoir.jpg') center/cover no-repeat",
    "Miles Morales-Earth 1610": "url('src/img/fond_miles.jpg') center/cover no-repeat",
    "Miguel O'Hara-Earth 2099": "url('src/img/fond_miguel.jpg') center/cover no-repeat",
    "Hobart Brown-Earth 138": "url('src/img/fond_hobart.jpg') center/cover no-repeat"
    };


    cardShuffle($cardsWrapper, $cards);

    $cards.forEach(function ($card) {
        $card.addEventListener("click", function () {
            console.log("click card");
            //
            //
            if(cardSelected == 0){
                $card.classList.add("returned");
                //
                cardSelected = 1;
                $firstCard = $card;
                firstCardVal = $card.dataset.name;
                //
                $cardLeft.textContent = firstCardVal;
            } else if (cardSelected == 1 && clickable == true) {
                //
                $card.classList.add("returned");
                //
                clickable = false;
                //
                cardSelected = 2;
                $secondCard = $card;
                secondCardVal = $card.dataset.name;
                //
                $cardRight.textContent = secondCardVal;
                // une fois les deux cartes choisies, on vérifie le résultat
                checkResult($cardLeft, $cardRight, $winpopup, $wincounter, $video);
            } else {
                console.log("nope");
            }

        });
    });

    const $reset = document.getElementById("reload");
    $reset.addEventListener("click", function(){
        // click sur le bouton de redémarrage
        console.log("click reload");
        //
        clickable = false
        // reset des cartes
        $cards.forEach(function($card){
            $card.classList.remove("returned");
        });
        //remettre tout a zéro
        currentPairs = 0;
        cardSelected = 0;
        $firstCard = " ";
        firstCardVal = " ";
        $secondCard = " ";
        secondCardVal = " ";
        wincount = 0;
        $winpopup.classList.add("hidden");
        //mélange de cartes
        setTimeout(() => {
            cardShuffle($cardsWrapper, $cards);
            clickable = true;
        }, 800);
        document.body.style.background = "url('src/img/fond_debut.jpg') center/150% no-repeat";
    })

    function checkResult(){
    console.log("checking results");
    //
    wincount++; // on incrémente le nombre de coup
    $wincounter.textContent = wincount;
    //
    setTimeout(() => {
        // ne se lance qu'au bout d'un certain temps
        if(firstCardVal == secondCardVal){
            // si le nom de la première et de la deuxième carte sont les mêmes
            // les deux cartes sont les mêmes
            console.log("win");
        
            currentPairs++;
            if (backgrounds[firstCardVal]) {
            document.body.style.background = backgrounds[firstCardVal];
            }

            // Joue le son sauf pour la dernière paire
            if (currentPairs < maxPairs && audios[firstCardVal]) {
            audios[firstCardVal].currentTime = 0;
            audios[firstCardVal].play();
            }

            if (currentPairs == maxPairs){
                // si on a trouvé toutes les paires
                // toutes les cartes ont été trouvées
                console.log("big winner !");
                // on affiche le pop up
                $winpopup.classList.remove("hidden");
                $video.play();
            }
        } else {
            // erreur
            console.log("fail");
            $firstCard.classList.remove("returned");
            $secondCard.classList.remove("returned");
        }
        // revenir au début pour le choix suivant
        $cardLeft.textContent = "-";
        $cardRight.textContent = "-";
        cardSelected = 0
        $firstCard = " ";
        firstCardVal = " ";
        $secondCard = " ";
        secondCardVal = " "
        //
        clickable = true;
    }, 700);
}
    
    $reset.addEventListener("click", function () {
        console.log("clic button");
    });
;