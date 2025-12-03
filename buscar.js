const productos = [
  {
    nombre: "saco clásico premium",
    descripcion: "Elegancia y estilo en cada detalle.",
    precio: "S/189.00",
    imagen: "imagenes/saco_premium.jpg",
    url: "colecciones.html#otono-invierno"
  },
  {
    nombre: "polo casual",
    descripcion: "Comodidad para el día a día.",
    precio: "S/79.00",
    imagen: "imagenes/polo_casual.jpg",
    url: "colecciones.html#casual"
  },
  {
    nombre: "pantalón chino",
    descripcion: "Versátil y moderno, ideal para toda ocasión.",
    precio: "S/129.00",
    imagen: "imagenes/pantalon_chino.jpg",
    url: "PaginaWeb_ForMen.html"
  },
  {
    nombre: "colección formal",
    descripcion: "Trajes y camisas que realzan tu presencia.",
    precio: "—",
    imagen: "imagenes/coleccion_formal.jpg",
    url: "colecciones.html#formal"
  },
  {
    nombre: "colección deportiva",
    descripcion: "Comodidad y estilo en cada movimiento.",
    precio: "—",
    imagen: "imagenes/coleccion_deportiva.jpg",
    url: "colecciones.html#deportiva"
  }
];

const inputBuscar = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const resultadoModal = document.getElementById("Resultado");
const textoResultado = document.getElementById("textoResultado");
const cerrarResultado = document.getElementById("cerrarResultado");

// FUNCION BUSQUEDA
function buscarProducto() {
  const texto = inputBuscar.value.toLowerCase().trim();
//SI NO SE ESCRIBE NADA Y SE PRESIONA EL ENTER, MUESTRA UN MENSAJE
  if (texto === "") {
    textoResultado.innerHTML = "<p>Debes escribir algo para buscar.</p>";
    resultadoModal.style.display = "flex";
    return;
  }
//SE FILTRAN LOS PRODUCTOS QUE COINCIDEN
  const encontrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(texto)
  );
//MOSTRAMOS LOS PRODUCTOS ENCONTRADOS
  if (encontrados.length > 0) {
    textoResultado.innerHTML = encontrados.map(p => `
      <div class="producto-buscado">
        <img src="${p.imagen}" alt="${p.nombre}">
        <h3>${p.nombre}</h3>
        <p>${p.descripcion}</p>
        <p><strong>${p.precio}</strong></p>
        <a href="${p.url}" class="btn">Ver producto</a>
      </div>
    `).join('');
  } else {
    textoResultado.innerHTML = "<p>No se encontraron productos.</p>";
  }

  resultadoModal.style.display = "flex";
}

// BOTON BUSCAR , SE EJECUTA LA FUNCION BUSCAR PRODUCTO
btnBuscar.addEventListener("click", buscarProducto);

// BUSCAMOS CON ENTER
inputBuscar.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    buscarProducto();
  }
});

// CERRAMOS CUADRO
cerrarResultado.addEventListener("click", () => {
  resultadoModal.style.display = "none";
});
