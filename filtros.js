// SISTEMA DE FILTROS
(function () {

    const productos = Array.from(document.querySelectorAll('.producto-buscado'));
    const filtroTalla = document.getElementById('filtroTalla');
    const precioMin = document.getElementById('precioMin');
    const precioMax = document.getElementById('precioMax');
    const btnAplicar = document.getElementById('aplicarFiltro');
    const btnLimpiar = document.getElementById('limpiarFiltro');
    const categoriaLinks = Array.from(document.querySelectorAll('.categoria-link'));

    function aplicarFiltros(categoriaSeleccionada = null) {
        const talla = filtroTalla.value;
        const min = precioMin.value ? parseFloat(precioMin.value) : null;
        const max = precioMax.value ? parseFloat(precioMax.value) : null;

        let categoriaActiva = categoriaSeleccionada;

        if (!categoriaActiva) {
            const activa = document.querySelector(".categoria-link.activo");
            if (activa) categoriaActiva = activa.getAttribute("data-categoria");
        }

        productos.forEach(prod => {
            const precio = parseFloat(prod.getAttribute("data-precio"));
            const categoria = prod.getAttribute("data-categoria").toLowerCase();
            const tallas = prod.getAttribute("data-tallas").split(",").map(e => e.trim());

            let okTalla = talla === "todas" || tallas.includes(talla);
            let okPrecio = true;
            if (min !== null && precio < min) okPrecio = false;
            if (max !== null && precio > max) okPrecio = false;

            let okCategoria = categoriaActiva === "todas" || categoriaActiva === categoria;

            if (okTalla && okPrecio && okCategoria) {
                prod.style.display = "";
            } else {
                prod.style.display = "none";
            }
        });

        mostrarMensajeNoResultados();
    }

    function mostrarMensajeNoResultados() {
        let existentes = productos.filter(p => p.style.display !== "none");

        let aviso = document.getElementById("noResultadosAviso");
        if (existentes.length === 0) {
            if (!aviso) {
                aviso = document.createElement("p");
                aviso.id = "noResultadosAviso";
                aviso.textContent = "No se encontraron productos con esos filtros.";
                aviso.style.color = "red";
                aviso.style.fontWeight = "bold";
                document.querySelector(".coleccion").appendChild(aviso);
            }
        } else {
            if (aviso) aviso.remove();
        }
    }

    function limpiarFiltros() {
        filtroTalla.value = "todas";
        precioMin.value = "";
        precioMax.value = "";

        categoriaLinks.forEach(c => c.classList.remove("activo"));

        const todas = document.querySelector('.categoria-link[data-categoria="todas"]');
        if (todas) todas.classList.add("activo");

        aplicarFiltros("todas");
    }

    categoriaLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            categoriaLinks.forEach(l => l.classList.remove("activo"));
            this.classList.add("activo");

            aplicarFiltros(this.getAttribute("data-categoria"));
        });
    });

    btnAplicar.addEventListener("click", () => aplicarFiltros());
    btnLimpiar.addEventListener("click", limpiarFiltros);

    // Filtros al cambiar la talla directamente
    filtroTalla.addEventListener("change", () => aplicarFiltros());

    // inicial
    const todas = document.querySelector('.categoria-link[data-categoria="todas"]');
    if (todas) todas.classList.add("activo");

    aplicarFiltros("todas");

})();
