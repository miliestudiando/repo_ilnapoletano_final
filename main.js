// Función para el carrito
// Es una variable de tipo lista/array
let preciosCarrito = [];

// La función es para agrupar mucho código para una tarea especifica
function abrirModal(pizza) {
    // Dentro hay que construir un objeto
    Swal.fire({
        title: pizza.nombre,
        html: `<img src="${pizza.imagen}"
                         alt="${pizza.nombre}"
                         style="width:100%; border-radius:8px; margin-bottom:12px">
                    <p style="color:#555; font-size:1rem; margin-bottom:12px">
                        ${pizza.descripcion}
                    </p>
                    <p style="color:#135D76; font-size:2rem; font-weight:bold; margin:0">
                        $ ${pizza.precio.toLocaleString('es-AR')}
                    </p>`,
        confirmButtonText: 'Cerrar',
        confirmButtonColor: '#0D7139',
        width: '500px'
    }); // End of Swal.fire
} // end of function

function calcularPrecio(pizza) {
    preciosCarrito.push(pizza.precio);
    // muestra el precio que se incorpora al carrito
    console.log(`Precios en el carrito: $${preciosCarrito}`);
    // si fuera "const" no se modifica el valor
    let total = 0;
    // recorre la lista
    preciosCarrito.forEach(precio => {
        // Tiene que sumar todo en el total
        // acumulador
        total = total + precio;
    }); // end of forEach
    console.log(total);
} // End of calcularPrecio

async function cargarProductos() {
    // Cargar el archivo JSON
    try {
        const response = await fetch('products.json');
        const data = await response.json();
        console.log(data);
        // Toma la class del HTML = gallery (UL)
        const gallery = document.querySelector('.gallery');
        // Con '' solo, vacía lo que haya dentro del elemento.
        gallery.innerHTML = '';
        // forEach recorre toda la lista
        data.productos.forEach(pizza => {
            // qué se agrega al HTML-Gallery
            const li = document.createElement('li');
            // agrega algo al <li>
            // toLocalString(es-AR) "localiza" el precio
            li.innerHTML = `<div class="box">
                    <figure>
                        <img class="img-clickeable" src="${pizza.imagen}" alt="${pizza.nombre}"/>
                        <figcaption>
                            <h3>${pizza.nombre}</h3>
                            <p>$ ${pizza.precio.toLocaleString('es-AR')}</p>
                            <time>${pizza.fecha}</time>
                        </figcaption>
                    </figure>
                    <button class="button" value="${pizza.id}" data-price="$ ${pizza.precio}">
                        Añadir al carrito <i class="fa-solid fa-cart-shopping"></i>
                    </button>
                </div>`;
            // Invoca la función para que funcione y muestre el modal/pestaña
            const img = li.querySelector('.img-clickeable');
            img.addEventListener('click', () => abrirModal(pizza));
            // Añade <li>'s al <ul class=gallery)
            gallery.appendChild(li);
            // Cálculo del precio con los botones
            // Atrapa a todos los botones
            const btn = li.querySelector('.button');
            // Agrega la funcionalidad de agregar al carrito con el click
            btn.addEventListener('click', () => calcularPrecio(pizza));
        }); // End of forEach
    } // End of try
    catch (error) {
        // Console ERROR no log
        console.error('Error al cargar productos:', error);
    }  // End of catch
} // End of Function
document.addEventListener('DOMContentLoaded', cargarProductos);

// Menú hamburguesa responsivos
function initMenuHamburguesa() {
    // Atrapa el botón y el nav
    const btn = document.getElementById('hamburger-btn');
    const nav = document.getElementById('main-nav');

    // Si no existen esos elementos, no hace nada
    if (!btn || !nav) return;

    // Función que abre/cierra el menú
    function toggleMenu() {
        // Agrega o saca la clase "open" del nav
        const estaAbierto = nav.classList.toggle('open');
        // Cambia el ícono del botón (hamburguesa <-> X) con una clase
        btn.classList.toggle('open', estaAbierto);
        // Actualiza el aria para accesibilidad
        btn.setAttribute('aria-expanded', estaAbierto);
    } // end of toggleMenu

    // Click en el botón hamburguesa
    btn.addEventListener('click', toggleMenu);

    // Cierra el menú al hacer click en un link
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            btn.classList.remove('open');
            btn.setAttribute('aria-expanded', false);
        });
    }); // end of forEach

    // Cierra el menú si la pantalla se agranda
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            nav.classList.remove('open');
            btn.classList.remove('open');
            btn.setAttribute('aria-expanded', false);
        }
    }); // end of resize listener
} // End of initMenuHamburguesa

document.addEventListener('DOMContentLoaded', initMenuHamburguesa);