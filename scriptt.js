let allTotal = 0;

function addToCart(element) {
    const mainEl = element.closest('.single-item');
    const price = mainEl.querySelector('.price').innerText;
    const name = mainEl.querySelector('h3').innerText;
    const quantity = parseInt(mainEl.querySelector('input').value);
    const cartItems = document.querySelector('.cart-items');

    if(quantity > 0) {
        price = price.substring(1);
        price = parseInt(price);
        let total = price * quantity;

        allTotal += total;

        cartItems.innerHTML += `<div class="cart-single-item">
                                    <h3>${name}</h3>
                                    <p>$${price} x ${quantity} = $${total}
                                    <button onclick="removeFromCart(this)" class="remove-item">Ukloni</button>
                                </div> `;

        document.querySelector('.total').innerText = `Total: $${allTotal}`

        element.innerText = 'Dodato';
        element.setAttribute('disabled', 'true');
    } else {
        alert('Odaberi kolicinu');
    }
}

function removeFromCart(element) {
    const mainEl = element.closest('.cart-single-item');
    const itemTotal = parseInt(mainEl.querySelector('.item-total').innerText);
    const name = mainEl.querySelector('h3').innerText;
    const vegetables = document.querySelectorAll('.single-item');

    allTotal -= itemTotal;

    document.querySelector('.total').innerText = `Total: $${allTotal}`;
    mainEl.remove();

    vegetables.forEach(function (vege) {
        const itemName = vege.querySelector('.si-content h3').innerText;

        if (itemName === name) {
            vege.querySelector('.actions input').value = 0;
            vege.querySelector('.actions button').removeAttribute('disabled');
            vege.querySelector('.actions button').innerText = 'Dodaj';
        }
    });
}