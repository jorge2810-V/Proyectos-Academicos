function agregarAlCarrito(nombre, precio, imagen) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.push({ nombre, precio, imagen });
  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert(`Se agregó "${nombre}" al carrito`);
}


function mostrarCarrito() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const contenedor = document.getElementById("carrito-contenido");
  const totalElemento = document.getElementById("total");

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>🛒 Por ahora tu carrito está vacío.</p>";
    totalElemento.textContent = "";
    return;
  }

  contenedor.innerHTML = carrito.map((p, index) => `
    <div class="producto-buscado">
      <img src="${p.imagen}" alt="${p.nombre}">
      <div class="producto-info">
        <h3>${p.nombre}</h3>
        <p>Precio: ${p.precio}</p>
      </div>
      <button onclick="eliminarProducto(${index})">Eliminar</button>
    </div>
  `).join('');

  let total = carrito.reduce((sum, p) => {
    let precioNum = parseFloat(p.precio.replace("S/", "").trim());
    return sum + (isNaN(precioNum) ? 0 : precioNum);
  }, 0);

  totalElemento.textContent = `Total: S/${total.toFixed(2)}`;
}

function eliminarProducto(index) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

if (document.getElementById("carrito-contenido")) {
  mostrarCarrito();
}
