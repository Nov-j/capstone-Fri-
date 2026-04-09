const generatorBtn = document.getElementById('generatorBtn');
const numbersContainer = document.getElementById('numbers');

generatorBtn.addEventListener('click', () => {
    generateAndDisplayNumbers();
});

function generateAndDisplayNumbers() {
    numbersContainer.innerHTML = '';
    generatorBtn.disabled = true;

    const lottoNumbers = generateUniqueNumbers();

    lottoNumbers.forEach((number, index) => {
        setTimeout(() => {
            const numberElement = createNumberElement(number);
            numbersContainer.appendChild(numberElement);
            if (index === lottoNumbers.length - 1) {
                generatorBtn.disabled = false;
            }
        }, index * 200);
    });
}

function generateUniqueNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }
    return Array.from(numbers).sort((a, b) => a - b);
}

function createNumberElement(number) {
    const numberElement = document.createElement('div');
    numberElement.classList.add('lotto-number');
    numberElement.textContent = number;
    return numberElement;
}

// Initial generation on page load
generateAndDisplayNumbers();
