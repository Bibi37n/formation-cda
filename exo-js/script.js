
function calculateTax(priceExclTax, rate) {
    return priceExclTax * rate / 100
}




function calculatePriceInclTax(priceExclTax, rate) {
    const res = calculateTax(priceExclTax, rate);
    return res + priceExclTax;
}




const buttonElement = document.querySelector('#button');
const prixElement = document.querySelector('#prix');
const TVAElement = document.querySelector('#TVA');
const paragraphe = document.getElementById('resultat_erreur');





buttonElement.addEventListener('click', () => {
    const prix = Number(prixElement.value);
    const TVA = Number(TVAElement.value);

    if (prixElement.value === "" || prix < 0) {
        paragraphe.textContent = 'Erreur : veuillez entrer un prix valide.';    
    } else {
        const montantTVA = calculateTax(prix, TVA);
        const prixTTC = calculatePriceInclTax(prix, TVA);        
        paragraphe.textContent = ""
        paragraphe.textContent = `TVA : ${montantTVA} € | Prix TTC : ${prixTTC} €`;
    }
});



    

