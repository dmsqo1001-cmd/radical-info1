class LottoNumbers extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.numbersContainer = document.createElement('div');
        this.shadowRoot.appendChild(this.numbersContainer);
        this.setupStyles();
        this.generate();
    }

    setupStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .lotto-number {
                display: inline-block;
                width: 50px;
                height: 50px;
                line-height: 50px;
                border-radius: 50%;
                background-color: #f5f5f5;
                margin: 5px;
                font-size: 1.5rem;
                font-weight: bold;
                color: var(--primary-color);
                box-shadow: 0 2px 4px var(--shadow-color);
            }
        `;
        this.shadowRoot.appendChild(style);
    }

    generate() {
        const numbers = new Set();
        while (numbers.size < 6) {
            const rand = Math.floor(Math.random() * 45) + 1;
            numbers.add(rand);
        }

        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        this.numbersContainer.innerHTML = '';
        for (const number of sortedNumbers) {
            const numberEl = document.createElement('span');
            numberEl.className = 'lotto-number';
            numberEl.textContent = number;
            this.numbersContainer.appendChild(numberEl);
        }
    }
}

customElements.define('lotto-numbers', LottoNumbers);

document.getElementById('generate-btn').addEventListener('click', () => {
    document.querySelector('lotto-numbers').generate();
});
