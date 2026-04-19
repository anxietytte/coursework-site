const orderSelectedBtn = document.getElementById('orderSelectedBtn');
const successOrderCard = document.getElementById('successOrderCard');
const selectedPizzasText = document.getElementById('selectedPizzasText');

if (orderSelectedBtn) {
    orderSelectedBtn.addEventListener('click', () => {
        const checkedPizzas = document.querySelectorAll('.pizza-check:checked');

        if (checkedPizzas.length === 0) {
            alert('Пожалуйста, выберите хотя бы одну пиццу.');
            return;
        }

        const pizzaNames = [];

        checkedPizzas.forEach((pizza) => {
            pizzaNames.push(pizza.value);
        });

        if (selectedPizzasText) {
            selectedPizzasText.textContent = 'Вы выбрали: ' + pizzaNames.join(', ') + '.';
        }

        if (successOrderCard) {
            successOrderCard.classList.add('show');
            successOrderCard.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

            setTimeout(() => {
                checkedPizzas.forEach((pizza) => {
                    pizza.checked = false;
                });

                successOrderCard.classList.remove('show');
            }, 5000);
        }
    });
}