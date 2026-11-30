# Soluciones Empresariales

Sitio web de una empresa ficticia que ofrece servicios profesionales y vende productos en una tienda online, con un carrito de compras.

Proyecto final del curso **Desarrollo Web — TalentoTech**.

## Páginas

- **Inicio** (`index.html`): presentación de la empresa, los 6 servicios que se contratan por hora, información de contacto y mapa.
- **Tienda** (`Tienda.html`): productos que se cargan desde internet, con foto, descripción y precio en dólares.
- **Carrito** (`Clientes.html`): lo que el cliente eligió, con botones para sumar, restar o quitar, el total en pesos y en dólares, y un formulario para confirmar la compra.

## Cómo verlo

Abrí `index.html` en el navegador. No hace falta instalar nada.

## Archivos

```
index.html        Inicio
Tienda.html       Tienda
Clientes.html     Carrito y compra
css/style.css     Estilos de todo el sitio
Js/
  productos.js        Lista de servicios
  tiendaProductos.js  Trae los productos de la tienda
  carrito.js          Funciones del carrito
  index.js            Muestra los servicios
  finalizar.js        Muestra el carrito y confirma la compra
```

## Cómo funciona

- Los **servicios** están escritos en `productos.js`. Se cobran en **pesos** y por **hora**.
- Los **productos** de la tienda se piden a [Fake Store API](https://fakestoreapi.com/). Se cobran en **dólares** y por **unidad**.
- El **carrito** se guarda en el navegador (`localStorage`), así que no se pierde al cambiar de página.
- Al confirmar la compra se piden nombre y email, se muestra un mensaje de agradecimiento y el carrito se vacía.

## Tecnologías

- HTML, CSS y JavaScript
- [SweetAlert2](https://sweetalert2.github.io/) para los mensajes
- [Font Awesome](https://fontawesome.com/) para los íconos
- [Google Fonts](https://fonts.google.com/) (tipografía Raleway)

## Mejoras pendientes

- Mostrar el mismo menú y pie de página en todas las páginas.
- Convertir los dólares a pesos para dar un único total.
- Validar que el email tenga un formato correcto.

## Publicación

El sitio se publica con **GitHub Pages** desde la rama `main` (en GitHub: *Settings → Pages*).

---

*La empresa, los datos de contacto y los productos son ficticios.*
