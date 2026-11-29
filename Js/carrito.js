
/* ============================================================
   FUNCIONES DEL CARRITO
   Este archivo se usa en las DOS paginas (index y finalizar).
   El carrito se guarda en localStorage para que no se pierda
   al cambiar de pagina.
   ============================================================ */

// Trae el carrito guardado. Si no hay nada, devuelve un array vacio.
function obtenerCarrito() {
  const carritoGuardado = localStorage.getItem("carrito");
  if (carritoGuardado === null) {
    return [];
  }
  return JSON.parse(carritoGuardado);   // texto -> array
}

// Guarda el carrito en localStorage.
function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));   // array -> texto
  actualizarContador();
}

// Agrega un producto al carrito usando su id.
// Si ya estaba, le suma 1 a la cantidad.
function agregarProducto(id) {
  const carrito = obtenerCarrito();

  // Buscamos el producto en el array de productos
  const producto = productos.find(function (p) {
    return p.id === id;
  });

  // Buscamos si ya esta en el carrito
  const itemEnCarrito = carrito.find(function (item) {
    return item.id === id;
  });

  if (itemEnCarrito) {
    itemEnCarrito.unidad = itemEnCarrito.unidad + 1;
  } else {
    carrito.push({
      id: producto.id,
      tipo: producto.tipo,
      nombre: producto.nombre,
      precio: producto.precio,
      unidad: 1
    });
  }

  guardarCarrito(carrito);
  // Cartelito chico (toast) arriba a la derecha que se va solo
  Swal.fire({
    toast: true,
    position: "top-end",
    icon: "success",
    title: "Agregaste: " + producto.nombre,
    showConfirmButton: false,
    timer: 1500
  });
}

// Saca un producto del carrito (todas sus unidades).
function eliminarProducto(id) {
  const carrito = obtenerCarrito();

  // filter se queda con todos MENOS el que tiene ese id
  const carritoNuevo = carrito.filter(function (item) {
    return item.id !== id;
  });

  guardarCarrito(carritoNuevo);
}

// Suma o resta UNA unidad (hora) a un producto del carrito.
// cambio vale +1 para sumar o -1 para restar.
// Si la cantidad llega a 0, el producto se borra del carrito.
function cambiarUnidad(id, cambio) {
  const carrito = obtenerCarrito();

  const itemEnCarrito = carrito.find(function (item) {
    return item.id === id;
  });

  if (!itemEnCarrito) {
    return;
  }

  itemEnCarrito.unidad = itemEnCarrito.unidad + cambio;

  if (itemEnCarrito.unidad <= 0) {
    eliminarProducto(id);
  } else {
    guardarCarrito(carrito);
  }
}

// Vacia el carrito por completo.
function vaciarCarrito() {
  guardarCarrito([]);
}

// Suma por separado: servicios en pesos, productos de la tienda en dólares.
// Devuelve un objeto con los dos totales: { pesos: ..., dolares: ... }
function calcularTotales() {
  const carrito = obtenerCarrito();
  let pesos = 0;
  let dolares = 0;

  for (let i = 0; i < carrito.length; i++) {
    const subtotal = carrito[i].precio * carrito[i].unidad;

    if (carrito[i].tipo === "producto") {
      dolares = dolares + subtotal;
    } else {
      pesos = pesos + subtotal;     // servicios (y los ítems viejos sin tipo)
    }
  }

  return { pesos: pesos, dolares: dolares };
}

// Cuenta cuantas unidades hay en total en el carrito.
function contarProductos() {
  const carrito = obtenerCarrito();
  let unidad = 0;

  for (let i = 0; i < carrito.length; i++) {
    unidad = unidad + carrito[i].unidad;
  }

  return unidad;
}

// Muestra el numerito rojo al lado del icono del carrito.
function actualizarContador() {
  const contador = document.getElementById("contador-carrito");
  contador.textContent = contarProductos();
}

// Convierte 18900 en "$18.900"
function formatearPrecio(numero) {
  return "$" + numero.toLocaleString("es-AR");
}

// Convierte 109.95 en "US$ 109,95" (siempre con 2 decimales)
function formatearDolares(numero) {
  return "US$ " + numero.toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Apenas carga la pagina, actualizamos el contador del header.
actualizarContador();