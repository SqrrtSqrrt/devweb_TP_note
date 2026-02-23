class Pokemon extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: "open" });
        this.name = this.getAttribute("name");
        this.type = this.getAttribute("type");
        this.hp = this.getAttribute("hp");
        this.image = this.getAttribute("image");
        this.color = this.getAttribute("color");
    }

    connectedCallback() {
        this.render();

        this.addEventListener("capture", () => {
            this.dispatchEvent(new CustomEvent("pokemon-captured", {
                bubbles: true,
                composed: true,
                detail: {
                    name: this.name,
                    type: this.type,
                    hp: this.hp,
                    image: this.image,
                    color: this.color
                }
            }));
        });
    }

    render() {
        this.shadowRoot.innerHTML = `

            <style>
                :host {
                    display: block;
                    width: 100%;
                }
                div {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: space-between;
                    background: ${this.color};
                    padding: 20px;
                    border-radius: 20px;
                    color: white;
                    min-height: 350px;
                    box-sizing: border-box;
                }
                img {
                    width: 100%;
                    max-width: 150px;
                    height: auto;
                }
                article {
                    flex-grow: 1;
                }
            </style>

            <div class="pokemon-list">
                <header>
                    <img src="${this.image}" />
                </header>
                <article>
                    <p>Nom : <strong>${this.name}</strong></p>
                    <p>Type : <strong>${this.type}</strong></p>
                    <p>hp : <strong>${this.hp}</strong></p>
                </article>
                <poke-ball></poke-ball>
            </div>
        `
    }
}

class Pokeball extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <link rel="stylesheet" href="styles.css">
            <button id="capture-button">Capturer</button>
        `;

        this.shadowRoot.querySelector("button").addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent("capture", {
                bubbles: true,
                composed: true
            }));
        });
    }
}

document.addEventListener("pokemon-captured", (event) => {
    const data = event.detail;

    const container = document.getElementById("capture-container");

    if (container) {
        container.innerHTML = `
            <h2>Pokémon capturé :</h2>
            <img src="${data.image}" width="120" />
            <p><strong>${data.name}</strong></p>
            <p>Type : ${data.type}</p>
            <p>HP : ${data.hp}</p>
        `;
    }
});

customElements.define("poke-ball", Pokeball);
customElements.define("pokemon-card", Pokemon);
