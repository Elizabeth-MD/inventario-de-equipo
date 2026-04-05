// A
// 1. Creamos una base de datos vacía
let inventario = ["Calculadora", "Apuntes", "Agua", "Regla"];

// 2. Referencias a los elementos del HTML
const btnAdd = document.getElementById('btn-add');
const botonLimpiar = document.getElementById('btn-limpiar');

const listaHTML = document.getElementById('lista-inventario');

// 3. La lógica del experimento
// Función para "dibujar" la lista en el HTML
function renderizarInventario() {
    // Primero limpiamos lo que haya para no repetir
    listaHTML.innerHTML = "";

    // BUCLE: Por cada elemento del array, creamos un <li>
    inventario.forEach((objeto, index) => {
        // Creamos el elemento en memoria
        const nuevoLi = document.createElement('li');

        // Le metemos el texto
        nuevoLi.textContent = `${index + 1}. ${objeto}`;

        // Lo inyectamos en el <ul> del HTML
        listaHTML.appendChild(nuevoLi);

        // Reto: Intenta añadir una línea dentro del forEach para que cada li tenga un estilo diferente si su índice es par o impar.
        if (index % 2 === 0 ) {
            // nuevoLi.style.backgroundColor = "#3f5579"
            nuevoLi.classList.add('par');
        } else {
            // nuevoLi.style.backgroundColor = "#30415d"
            nuevoLi.classList.add('impar');
        };
    });
};

// Lógica para añadir cosas
btnAdd.addEventListener('click', () => {
    const input = document.getElementById('item-nombre');
    if (input.value !== "") {
        inventario.push(input.value);
        input.value = "";
        renderizarInventario();
    }
});

// B.3. Lógica para borrar cosas
botonLimpiar.addEventListener('click', () => {
    inventario = [];
    renderizarInventario();
});

// Ejecutamos una vez al cargar para ver lo que ya hay
renderizarInventario();





/*  A   */
// X
// 1. Creamos un Array a modo base de datos de nuestras frases (impulsos)

// 2. Referencias a los elementos del HTML

// 3. La lógica del experimento
