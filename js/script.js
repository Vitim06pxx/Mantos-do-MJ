// ======================================
// CONFIGURAÇÕES DA MJ HOUSE
// ======================================

// Número provisório.
// Depois substitua pelo número real com código do país e DDD.
// Exemplo de formato: 5511999999999

const whatsappNumber = "5511999999999";


// ======================================
// PRODUTOS
// ======================================

const products = [
    {
        id: 1,
        name: "Camisa MJ Performance",
        category: "camisas",
        type: "CAMISAS",
        price: 129.90,
        tag: "MAIS VENDIDO",
        graphic: "MJ",
        detail: "PERFORMANCE"
    },
    {
        id: 2,
        name: "Camisa Street Football",
        category: "camisas",
        type: "CAMISAS",
        price: 119.90,
        tag: "NOVO",
        graphic: "10",
        detail: "STREET FOOTBALL"
    },
    {
        id: 3,
        name: "Garrafa Sport 750ml",
        category: "acessorios",
        type: "ACESSÓRIOS",
        price: 49.90,
        tag: "",
        graphic: "H₂O",
        detail: "HYDRATION"
    },
    {
        id: 4,
        name: "Shorts Training",
        category: "treino",
        type: "TREINO",
        price: 89.90,
        tag: "",
        graphic: "TRAIN",
        detail: "ACTIVE"
    },
    {
        id: 5,
        name: "Boné MJ Classic",
        category: "acessorios",
        type: "ACESSÓRIOS",
        price: 69.90,
        tag: "",
        graphic: "MJ",
        detail: "CLASSIC"
    },
    {
        id: 6,
        name: "Regata Game Day",
        category: "camisas",
        type: "CAMISAS",
        price: 99.90,
        tag: "",
        graphic: "GAME",
        detail: "DAY"
    },
    {
        id: 7,
        name: "Meião Pro Match",
        category: "treino",
        type: "TREINO",
        price: 39.90,
        tag: "",
        graphic: "PRO",
        detail: "MATCH"
    },
    {
        id: 8,
        name: "Mochila Sports",
        category: "acessorios",
        type: "ACESSÓRIOS",
        price: 159.90,
        tag: "DESTAQUE",
        graphic: "MJ",
        detail: "SPORTS"
    }
];


// ======================================
// FUNÇÕES GERAIS
// ======================================

const money = (value) => {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};


function createWhatsAppLink(message) {
    const text = encodeURIComponent(message);

    return `https://wa.me/${whatsappNumber}?text=${text}`;
}


function openWhatsApp(message) {
    const link = createWhatsAppLink(message);

    window.open(link, "_blank", "noopener,noreferrer");
}


// ======================================
// LINKS GERAIS DO WHATSAPP
// ======================================

const generalMessage =
    "Olá! Conheci a MJ HOUSE pelo site e gostaria de saber mais sobre os produtos.";

document.querySelectorAll(".whatsapp-link").forEach(link => {
    link.href = createWhatsAppLink(generalMessage);
});


// ======================================
// RENDERIZAÇÃO DOS PRODUTOS
// ======================================

const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const noResults = document.getElementById("no-results");

let activeFilter = "todos";


function renderProducts() {
    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            activeFilter === "todos" ||
            product.category === activeFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.type.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    noResults.hidden = filteredProducts.length > 0;

    grid.innerHTML = filteredProducts.map(product => {

        return `
            <article class="product-card">

                <div class="product-image">

                    <span class="product-badge">
                        ${product.tag || "MJ HOUSE"}
                    </span>

                    <div class="product-graphic">
                        ${product.graphic}
                        <small>${product.detail}</small>
                    </div>

                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${product.type}
                    </span>

                    <h3>${product.name}</h3>

                    <div class="product-bottom">

                        <strong class="product-price">
                            ${money(product.price)}
                        </strong>

                        <button
                            class="product-buy"
                            type="button"
                            data-product-id="${product.id}"
                            aria-label="Consultar ${product.name} pelo WhatsApp">

                            COMPRAR <span>↗</span>

                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join("");
}


// ======================================
// FILTROS DE CATEGORIA
// ======================================

const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        renderProducts();

    });

});


// ======================================
// PESQUISA DE PRODUTOS
// ======================================

searchInput.addEventListener("input", renderProducts);


// ======================================
// BOTÕES DE COMPRA
// ======================================

grid.addEventListener("click", event => {

    const button = event.target.closest(".product-buy");

    if (!button) return;

    const productId = Number(button.dataset.productId);

    const product = products.find(item => {
        return item.id === productId;
    });

    if (!product) return;

    const message = `
Olá! Tenho interesse em um produto da MJ HOUSE.

Produto: ${product.name}
Preço anunciado: ${money(product.price)}

Gostaria de saber sobre disponibilidade, tamanhos e formas de pagamento.
    `.trim();

    openWhatsApp(message);

});


// ======================================
// CATEGORIAS DA ÁREA INICIAL
// ======================================

document.querySelectorAll("[data-category-link]").forEach(link => {

    link.addEventListener("click", () => {

        const category = link.dataset.categoryLink;

        activeFilter = category;

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );
        });

        renderProducts();

    });

});


// ======================================
// SERVIÇOS MJ HOUSE
// ======================================

const serviceButtons = document.querySelectorAll(".service-button");

serviceButtons.forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        const service = button.dataset.service;

        let message = "";

        if (service === "personalizacao") {

            message = `
Olá! Conheci a MJ HOUSE pelo site e gostaria de solicitar uma personalização de camisa.

Gostaria de saber os serviços disponíveis, valores e prazos.
            `.trim();

        }

        if (service === "recuperacao") {

            message = `
Olá! Conheci a MJ HOUSE pelo site e gostaria de solicitar a recuperação de uma personalização.

Tenho uma camisa com detalhes soltando e gostaria de enviar uma foto para avaliação.

Gostaria de saber os valores e prazos.
            `.trim();

        }

        if (message) {
            openWhatsApp(message);
        }

    });

});

// ======================================
// MENU MOBILE
// ======================================

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

    const menuOpened = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", menuOpened);

    menuToggle.setAttribute(
        "aria-label",
        menuOpened ? "Fechar menu" : "Abrir menu"
    );

});


nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Abrir menu");

    });

});


// ======================================
// ANO AUTOMÁTICO NO RODAPÉ
// ======================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ======================================
// INICIALIZAÇÃO
// ======================================

renderProducts();
