const generationButton = document.getElementById('generation');
const annullationButton = document.getElementById('annullation');
const biglietto = document.getElementById('biglietto');

generationButton.addEventListener('click', function () {
    biglietto.style.display = 'block';  //avendo usato display: none per far scomparire il div del biglietto serve questo per farlo comparire
});
annullationButton.addEventListener('click', function () {
    biglietto.style.display = 'none'; //questo serve per riattivare il display: none al click di "annulla" per tornare indietro
});



