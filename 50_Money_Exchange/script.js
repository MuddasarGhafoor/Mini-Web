const currencyOne = document.getElementById('currency-one');
const amountOne = document.getElementById('amount-one');
const currencyTwo = document.getElementById('currency-two');
const amountTwo = document.getElementById('amount-two');
const rateEl = document.getElementById('rate');
const swap = document.getElementById('swap');

// List of currency codes
const currencyList = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "INR", "PKR"];

// Populate dropdowns
currencyList.forEach(code => {
    currencyOne.innerHTML += `<option value="${code}">${code}</option>`;
    currencyTwo.innerHTML += `<option value="${code}">${code}</option>`;
});

// Set default values
currencyOne.value = "USD";
currencyTwo.value = "EUR";

// Fetch exchange rates
async function calculate() {
    const base = currencyOne.value;
    const target = currencyTwo.value;
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`);
    const data = await res.json();
    const rate = data.rates[target];

    rateEl.textContent = `1 ${base} = ${rate.toFixed(2)} ${target}`;
    amountTwo.value = (amountOne.value * rate).toFixed(2);
}

// Swap currencies
swap.addEventListener('click', () => {
    [currencyOne.value, currencyTwo.value] = [currencyTwo.value, currencyOne.value];
    calculate();
});

// Event Listeners
currencyOne.addEventListener('change', calculate);
amountOne.addEventListener('input', calculate);
currencyTwo.addEventListener('change', calculate);
amountTwo.addEventListener('input', calculate);

// Initial calculation
calculate();
