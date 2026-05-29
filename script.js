const stock = [
    {
        id: 1,
        name: "Glock 19 Gen5",
        type: "pistolas",
        typeLabel: "Pistola",
        image: "images/glock19.png",
        description: "Pistola compacta de 9mm, ideal para porte oculto y precisión superior. Fiable en cualquier entorno de combate.",
        price: "$550"
    },
    {
        id: 2,
        name: "Desert Eagle .50",
        type: "pistolas",
        typeLabel: "Pistola",
        image: "images/desert_eagle.png",
        description: "Poderosa pistola semiautomática de grueso calibre. Impacto devastador garantizado a cortas distancias.",
        price: "$1,800"
    },
    {
        id: 9,
        name: "Beretta M9",
        type: "pistolas",
        typeLabel: "Pistola",
        image: "images/beretta_m9.png",
        description: "Clásica pistola 9mm de servicio militar. Excelente capacidad y fiabilidad legendaria en el campo.",
        price: "$600"
    },
    {
        id: 10,
        name: "Colt M1911",
        type: "pistolas",
        typeLabel: "Pistola",
        image: "images/colt_m1911.png",
        description: "Diseño centenario calibre .45 ACP. Poder de parada insuperable en armazón y corredera de acero sólido.",
        price: "$850"
    },
    {
        id: 11,
        name: "MP5 Táctico",
        type: "subfusiles",
        typeLabel: "Subfusil",
        image: "images/mp5.png",
        description: "El subfusil 9mm insignia de fuerzas especiales. Fuego controlable y diseño compacto de alta efectividad.",
        price: "$1,500"
    },
    {
        id: 12,
        name: "FN P90",
        type: "subfusiles",
        typeLabel: "Subfusil",
        image: "images/fn_p90.png",
        description: "Arma PDW calibre 5.7x28mm con cargador de 50 cartuchos. Altísima cadencia en un revolucionario formato bullpup.",
        price: "$1,900"
    },
    {
        id: 13,
        name: "Uzi IMI",
        type: "subfusiles",
        typeLabel: "Subfusil",
        image: "images/uzi.png",
        description: "Subfusil clásico y compacto. Muy confiable, rústico e ideal para disparos desde vehículos y espacios cerrados.",
        price: "$750"
    },
    {
        id: 3,
        name: "Remington 870 Tact.",
        type: "escopetas",
        typeLabel: "Escopeta",
        image: "images/remington_870.png",
        description: "Escopeta de corredera calibre 12, el estándar dorado para la defensa personal y fuerzas especiales.",
        price: "$450"
    },
    {
        id: 4,
        name: "Benelli M4",
        type: "escopetas",
        typeLabel: "Escopeta",
        image: "images/benelli_m4.png",
        description: "Operación semiautomática con sistema de gas. Confiabilidad extrema probada en escenarios de guerra.",
        price: "$2,100"
    },
    {
        id: 14,
        name: "Mossberg 500",
        type: "escopetas",
        typeLabel: "Escopeta",
        image: "images/mossberg_500.png",
        description: "Escopeta de bombeo extremadamente resistente. Ampliamente equipada para entornos tácticos impredecibles.",
        price: "$400"
    },
    {
        id: 5,
        name: "M4A1 Carbine",
        type: "fusiles",
        typeLabel: "Fusil",
        image: "images/m4a1.png",
        description: "Rifle de asalto automático 5.56mm. Plataforma versátil, ligera y altamente personalizable.",
        price: "$1,200"
    },
    {
        id: 6,
        name: "AK-47 Modernizado",
        type: "fusiles",
        typeLabel: "Fusil",
        image: "images/ak47.png",
        description: "Clásica plataforma 7.62mm modernizada con rieles integrados para accesorios tácticos.",
        price: "$950"
    },
    {
        id: 15,
        name: "SCAR-H",
        type: "fusiles",
        typeLabel: "Fusil",
        image: "images/scar_h.png",
        description: "Potente rifle de batalla calibre 7.62x51mm. Máximo impacto y modularidad extrema en situación de combate constante.",
        price: "$3,100"
    },
    {
        id: 16,
        name: "Steyr AUG",
        type: "fusiles",
        typeLabel: "Fusil",
        image: "images/steyr_aug.png",
        description: "Fusil de diseño moderno y compacto gracias al sistema bullpup. Ergonomía superior manteniendo gran precisión.",
        price: "$2,200"
    },
    {
        id: 7,
        name: "AWP Accuracy Int.",
        type: "francotiradores",
        typeLabel: "Francotirador",
        image: "images/awp.png",
        description: "Rifle de cerrojo .338 Lapua Magnum. Precisión letal y comprobada a distancias extremas.",
        price: "$4,500"
    },
    {
        id: 8,
        name: "Barrett M82A1",
        type: "francotiradores",
        typeLabel: "Francotirador",
        image: "images/barrett_m82.png",
        description: "Rifle semiautomático calibre .50 BMG. Capacidad anti-material sin precedentes en largo alcance extremo.",
        price: "$8,900"
    },
    {
        id: 17,
        name: "Dragunov SVD",
        type: "francotiradores",
        typeLabel: "Francotirador",
        image: "images/dragunov_svd.png",
        description: "Emblemático rifle de tirador designado. Robusto, semiautomático y excelente óptica pasiva.",
        price: "$2,500"
    },
    {
        id: 18,
        name: "M134 Minigun",
        type: "pesadas",
        typeLabel: "Arma Pesada",
        image: "images/m134_minigun.png",
        description: "Ametralladora rotativa de 6 cañones. Cadencia absurda de 3000 rondas por minuto. Devastación pura y absoluta.",
        price: "$35,000"
    },
    {
        id: 19,
        name: "M249 SAW",
        type: "pesadas",
        typeLabel: "Arma Pesada",
        image: "images/m249_saw.png",
        description: "Ametralladora ligera de apoyo. Fuego incesante y supresivo calibre 5.56mm con cargador de cinturón.",
        price: "$4,200"
    },
    {
        id: 20,
        name: "RPG-7",
        type: "pesadas",
        typeLabel: "Arma Pesada",
        image: "images/rpg7.png",
        description: "Lanzacohetes antitanque e infantería. Una solución portátil supremamente explosiva que domina las calles.",
        price: "$1,100"
    }
];

const stockGrid = document.getElementById('stock-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderStock(items) {
    stockGrid.innerHTML = '';
    
    if(items.length === 0) {
        stockGrid.innerHTML = '<p style="text-align:center; grid-column:1/-1; color:var(--text-secondary); font-size:1.2rem;">No hay armas en esta categoría.</p>';
        return;
    }

    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'weapon-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="weapon-image" onerror="this.src='https://via.placeholder.com/400x300/111111/d8b857?text=${item.name}'">
            <div class="weapon-info">
                <div class="weapon-header">
                    <h2 class="weapon-name">${item.name}</h2>
                    <span class="weapon-type">${item.typeLabel}</span>
                </div>
                <p class="weapon-description">${item.description}</p>
                <div class="weapon-footer">
                    <span class="weapon-price">${item.price}</span>
                    <button class="btn-buy" onclick="alert('¡Has seleccionado: ${item.name}! Listo para el despliegue.')">Comprar</button>
                </div>
            </div>
        `;
        
        stockGrid.appendChild(card);
    });
}

// Render initial state
renderStock(stock);

// Filter logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add to clicked
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        if(filterValue === 'all') {
            renderStock(stock);
        } else {
            const filteredItems = stock.filter(item => item.type === filterValue);
            renderStock(filteredItems);
        }
    });
});
