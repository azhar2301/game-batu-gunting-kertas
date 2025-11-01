// BATU GUNTING KERTAS

const pilihan = ["batu", "gunting", "kertas"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
let playerScore = 0;
let computerScore = 0;

function playGame(pilihanPlayer){

    const pilihanKomputer = pilihan[Math.floor(Math.random() * 3)];
    let hasil = "";

    console.log(pilihanKomputer)

    if(pilihanPlayer === pilihanKomputer){
        hasil = "SERI";
    }
    else{
        switch(pilihanPlayer){
            case "batu":
                hasil = (pilihanKomputer === "gunting") ? "KAMU MENANG" : "KAMU KALAH";
                break;
            case "gunting" :
                hasil = (pilihanKomputer === "kertas") ? "KAMU MENANG" : "KAMU KALAH";
                break;
            case "kertas" :
                hasil = (pilihanKomputer === "batu") ? "KAMU MENANG" : "KAMU KALAH";
                break
        }
    }
    playerDisplay.textContent = `PLAYER: ${pilihanPlayer}`;
    computerDisplay.textContent = `COMPUTER: ${pilihanKomputer}`;
    resultDisplay.textContent = hasil;

    resultDisplay.classList.remove("kaloMenang", "kaloKalah"); // ini supaya bisa reset warna kalo menang hijau, terus pas kalah jadi merah

    switch(hasil){
        case "KAMU MENANG":
            resultDisplay.classList.add("kaloMenang");
            playerScore++;
            playerScoreDisplay.textContent = playerScore;
            break;
        case "KAMU KALAH":
            resultDisplay.classList.add("kaloKalah");
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break;
    }
}