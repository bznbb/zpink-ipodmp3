const audio = document.getElementById("mon-audio");
const btnPlay = document.getElementById("btn-play");
const btnStop = document.getElementById("btn-stop");
const btnSuivant = document.getElementById("btn-suivant");

const chansons = ["musiques/musique1.mp3", "musiques/musique2.mp3",];
const pochettes = ["images/pochette1.jpg", "images/pochette2.png"]
let indexActuel = 0; 

  if (indexActuel >= chansons.length) {
    indexActuel = 0;
  }

  audio.src = chansons[indexActuel]; 
  audio.play(); 


btnPlay.addEventListener("click", function() {
  audio.play();
});

btnStop.addEventListener("click", function() {
  audio.pause();
});

btnSuivant.addEventListener("click", function() {
  indexActuel = indexActuel + 1;

  if (indexActuel >= chansons.length) {
    indexActuel = 0;
  }

  audio.src = chansons[indexActuel];
  audio.play();

audio.src = chansons[indexActuel];

document.getElementById("pochette").src = pochettes[indexActuel];

audio.play();

});
