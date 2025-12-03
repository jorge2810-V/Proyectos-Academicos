const menuBtn = document.getElementById('menu-btn');
const categoriesMenu = document.getElementById('categories-menu');

// 2. Definir la función que alterna la visibilidad
function toggleMenu() {
    // Alterna la clase 'open'. Si la tiene, la quita; si no la tiene, la pone.
    categoriesMenu.classList.toggle('open');
    
    // Actualiza el atributo ARIA para accesibilidad
    const isExpanded = categoriesMenu.classList.contains('open');
    menuBtn.setAttribute('aria-expanded', isExpanded);
}

// 3. Añadir un "escuchador de eventos" al botón
menuBtn.addEventListener('click', toggleMenu);