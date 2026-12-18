//ukupan iznos proizvoda
let racun = 0;

//podaci o proizvodima
let krompir = {
    ime: "Krompir",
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

//dodavanje krompira u korpu

document.getElementById("dodaj1").addEventListener("click", function () {
        //pretvaranje unete vrednosti u broj
    let kolicina = parseInt(document.getElementById("kol1").value) || 0;

        krompir.kolicina += kolicina;
        krompir.ukupno = krompir.cena * krompir.kolicina;
        racun = krompir.ukupno + paradajz.ukupno + sargarepa.ukupno;

        //azuriranje prikaza proizvoda u korpi
        document.getElementById("cart-krompir").innerHTML =
            `<p>${krompir.ime} - ${krompir.kolicina} x $${krompir.cena} = $${krompir.ukupno}</p>`;

        //azuriranje ukupne sume
        document.querySelector(".total").innerText = `Ukupno: $${racun}`;

        if (kolicina === 0) {
    document.getElementById("cart-krompir").innerHTML = "";
}
})



//dodavanje paradajza u korpu
document.getElementById("dodaj2").addEventListener("click", function () {
    //pretvaranje unete vrednosti u broj
    let kolicina = parseInt(document.getElementById("kol2").value) || 0;

    paradajz.kolicina = kolicina;
    paradajz.ukupno = paradajz.cena * kolicina;
    racun = krompir.ukupno + paradajz.ukupno + sargarepa.ukupno;

    //azuriranje prikaza proizvoda u korpi
    document.getElementById("cart-paradajz").innerHTML =
        `<p>${paradajz.ime} - ${kolicina} x $${paradajz.cena} = $${paradajz.ukupno}</p>`;

    //azuriranje u sume
    document.querySelector(".total").innerText = `Ukupno: $${racun}`;

    if (kolicina === 0) {
    document.getElementById("cart-paradajz").innerHTML = "";
}
});


//dodavanje sargarepe u korpu
document.getElementById("dodaj3").addEventListener("click", function () {
    //pretvaranje unete vrednosti u broj
    let kolicina = parseInt(document.getElementById("kol3").value) || 0;

    sargarepa.kolicina = kolicina;
    sargarepa.ukupno = sargarepa.cena * kolicina;
    racun = krompir.ukupno + paradajz.ukupno + sargarepa.ukupno;

    //azuriranje prikaza proizvoda u korpi
    document.getElementById("cart-sargarepa").innerHTML =
        `<p>${sargarepa.ime} - ${kolicina} x $${sargarepa.cena} = $${sargarepa.ukupno}</p>`;

    //azuriranje u sume
    document.querySelector(".total").innerText = `Ukupno: $${racun}`;

    if (kolicina === 0) {
    document.getElementById("cart-sargarepa").innerHTML = "";
}
});