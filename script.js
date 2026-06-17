document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. MOCK DATA: Jogos
    // ==========================================
    const discountGames = [
        {
            id: 1,
            title: "God of War",
            tag: "BASIC GAME",
            image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1tmu.png",
            discount: "-75%",
            oldPrice: "$39.99",
            currentPrice: "$9.99"
        },
        {
            id: 2,
            title: "Cyberpunk 2077",
            tag: "BASIC GAME",
            image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r7f.png",
            discount: "-50%",
            oldPrice: "$29.99",
            currentPrice: "$14.99"
        },
        {
            id: 3,
            title: "Control",
            tag: "BASIC GAME",
            image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1qnv.png",
            discount: "-75%",
            oldPrice: "$39.99",
            currentPrice: "$9.99"
        },
        {
            id: 4,
            title: "Hogwarts Legacy",
            tag: "BASIC GAME",
            image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5zrr.png",
            discount: "-25%",
            oldPrice: "$59.99",
            currentPrice: "$44.99"
        },
        {
            id: 5,
            title: "Elden Ring",
            tag: "PREMIUM EDITION",
            image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.png",
            discount: "-30%",
            oldPrice: "$59.99",
            currentPrice: "$41.99"
        }
    ];

    // ==========================================
    // 2. RENDERIZAÇÃO DINÂMICA
    // ==========================================
    const gridContainer = document.getElementById('discount-games-grid');

    if (gridContainer) {
        discountGames.forEach(game => {
            const cardHTML = `
                <div class="game-card">
                    <div class="card-image-wrapper">
                        <img src="${game.image}" alt="${game.title}">
                    </div>
                    <span class="game-tag">${game.tag}</span>
                    <h4 class="game-title">${game.title}</h4>
                    <div class="game-price-row">
                        <span class="discount-badge">${game.discount}</span>
                        <span class="old-price">${game.oldPrice}</span>
                        <span class="current-price">${game.currentPrice}</span>
                    </div>
                </div>
            `;
            gridContainer.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    // ==========================================
    // 3. INTERATIVIDADE DA SIDEBAR
    // ==========================================
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            // Remove active class de todos
            navItems.forEach(nav => nav.classList.remove('active'));
            // Adiciona no clicado
            item.classList.add('active');
        });
    });

    console.log("Loja de Jogos UI/UX Carregada com Sucesso!");
});
