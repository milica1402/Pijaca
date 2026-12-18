let racun = 0;
let mesto = 0;

//podaci o proizvodima
let krompir = {
    ime: "Krompiric",
    cena: 10,
    kolicina: 0,
    ukupno: 0
};

let paradajz = {
    ime: "Paradajz",
    cena: 20,
    kolicina: 0,
    ukupno: 0 
};

let sargarepa = {
    ime: "Šargarepa",
    cena: 30,
    kolicina: 0,
    ukupno: 0
};




function dodajUKorpu(proizvod, kol) {

    proizvod.kolicina += kol;
    proizvod.ukupno += proizvod.kolicina * proizvod.cena;
    racun += proizvod.ukupno;

    if (proizvod === krompir) {
        mesto = document.getElementById("cart-krompir");
    } else if (proizvod === paradajz) {
        mesto = document.getElementById("cart-paradajz");
    } else {
        mesto = document.getElementById("cart-sargarepa");
    }

    mesto.innerHTML = `<p>${proizvod.ime} - ${proizvod.kolicina} x $${proizvod.cena} = $${proizvod.ukupno}</p>`;

    document.querySelector(".total").innerText = `Ukupno: $${racun}`;
}


document.getElementById("dodaj1").addEventListener("click", function(){
    let kol = parseInt(document.getElementById("kol1").value);
    dodajUKorpu(krompir, kol);
})

document.getElementById("dodaj2").addEventListener("click", function(){
    let kol = parseInt(document.getElementById("kol2").value);
    dodajUKorpu(paradajz, kol);
})

document.getElementById("dodaj3").addEventListener("click", function(){
    let kol = parseInt(document.getElementById("kol3").value);
    dodajUKorpu(sargarepa, kol);
})