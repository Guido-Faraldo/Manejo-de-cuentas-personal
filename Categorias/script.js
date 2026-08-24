const btnSumarIngresos = document.getElementById("btn-ingresos");
const btnSumarEgresos = document.getElementById("btn-egresos");
const modalCategoria = document.getElementById("modal-categoria");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
const inputCategoria = document.getElementById("nombre-categoria");
const btnCancelar = document.getElementById("btn-cancelar-modal");
const btnAgregar = document.getElementById("btn-confirmar-categoria");
const contenedorIngresos = document.getElementById("contenedor-categorias-ingresos");
const contenedorEgresos = document.getElementById("contenedor-categorias-egresos");
let categoriasIngresos = JSON.parse(localStorage.getItem("categoriasIngresos")) || [];
let categoriasEgresos = JSON.parse(localStorage.getItem("categoriasEgresos")) || [];
let tipoDeCategoria = "";
const modalPreguntaSeguridad = document.getElementById("modal-categoria-seguridad");
const btnCerrarModalSeguridad = document.getElementById("btn-cerrar-modal-seguridad");
const btnCancelarModalSeguridad = document.getElementById("btn-no-borrar");
const btnBorrarDefinitavemnte = document.getElementById("btn-confirmar-eliminacion");
let categoriaSeleccionada = "";
let tipoCategoriaSeleccionada = "";


btnSumarIngresos.addEventListener("click", () => {
    modalCategoria.style.display = "flex";
    inputCategoria.focus();
    tipoDeCategoria = "ingresos";
});

btnSumarEgresos.addEventListener("click", () => {
    modalCategoria.style.display = "flex";
    inputCategoria.focus();
    tipoDeCategoria = "egresos";
});

btnCerrarModal.addEventListener("click", () => {
    modalCategoria.style.display = "none";
    inputCategoria.value = "";
});

btnCancelar.addEventListener("click", () => {
    modalCategoria.style.display = "none";
    inputCategoria.value = "";
});

function guardarCategoria() {
    if (inputCategoria.value.trim() === ""){
        alert("No se puede agregar una categoría vacia, escriba un nombre.");
        return;
    }

    const nombre = capitalizarPalabras(inputCategoria.value.trim());

    if (categoriaSeleccionada !== "") {
        if (tipoCategoriaSeleccionada === "ingresos") {
            const indice = categoriasIngresos.indexOf(categoriaSeleccionada);
            if (nombre === categoriaSeleccionada) {
                alert("El nombre elegido ya es igual al anterior.");
                inputCategoria.focus();
                return;
            }
            if (categoriasIngresos.includes(nombre)) {
                alert("Esta categoría ya existe.");
                inputCategoria.focus();
                return;
            }
            categoriasIngresos[indice] = nombre;
            localStorage.setItem("categoriasIngresos", JSON.stringify(categoriasIngresos));
            

        } else {
            const indice = categoriasEgresos.indexOf(categoriaSeleccionada);
            if (nombre === categoriaSeleccionada) {
                alert("El nombre elegido ya es igual al anterior.");
                inputCategoria.focus();
                return;
            }
            if (categoriasEgresos.includes(nombre)) {
                alert("Esta categoría ya existe.");
                inputCategoria.focus();
                return;
            }
            categoriasEgresos[indice] = nombre;
            localStorage.setItem("categoriasEgresos", JSON.stringify(categoriasEgresos));
            
        }
        categoriaSeleccionada = "";
        tipoCategoriaSeleccionada = "";
    } else {
        if (tipoDeCategoria === "ingresos"){
            if (categoriasIngresos.includes(nombre)) {
                alert("Esta categoría ya existe.");
                return;
            }
            categoriasIngresos.push(nombre);
            localStorage.setItem("categoriasIngresos", JSON.stringify(categoriasIngresos));
        }else{
            if (categoriasEgresos.includes(nombre)) {
                alert("Esta categoría ya existe.");
                return;
            }
            categoriasEgresos.push(nombre);
            localStorage.setItem("categoriasEgresos", JSON.stringify(categoriasEgresos));
        }
    }

    modalCategoria.style.display = "none";
    inputCategoria.value = "";

    categoriaSeleccionada = "";
    tipoCategoriaSeleccionada = "";
    tipoDeCategoria = "";

    cargarCategorias()
}

btnAgregar.addEventListener("click", guardarCategoria);

inputCategoria.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        guardarCategoria();
    }
});

function capitalizarPalabras(texto) {
    return texto
        .toLowerCase()
        .split(" ")
        .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
        .join(" ");
}

function cargarCategorias() {
    contenedorIngresos.innerHTML = "";
    contenedorEgresos.innerHTML = "";

    categoriasIngresos.forEach(categoria => {
        contenedorIngresos.innerHTML += `<div class="categoria">
                                            <p class="texto-nombre-categoria"><span id="punto-verde">●</span> ${categoria}</p>
                                            <div class="bloque-contenedor-botones">
                                                <button class="botones-categorias btn-editar" data-categoria="${categoria}">✏️</button>
                                                <button class="botones-categorias btn-borrar" data-categoria="${categoria}">✕</button>
                                            </div>
                                        </div>`
    });

    categoriasEgresos.forEach(categoria => {
        contenedorEgresos.innerHTML += `<div class="categoria">
                                            <p class="texto-nombre-categoria"><span id="punto-rojo">●</span> ${categoria}</p>
                                            <div class="bloque-contenedor-botones">
                                                <button class="botones-categorias btn-editar" data-categoria="${categoria}">✏️</button>
                                                <button class="botones-categorias btn-borrar" data-categoria="${categoria}">✕</button>
                                            </div>
                                        </div>`
    });
}

contenedorIngresos.addEventListener("click", (evento) => {
    if (evento.target.classList.contains("btn-borrar")) {
        categoriaSeleccionada = evento.target.dataset.categoria;
        tipoCategoriaSeleccionada = "ingresos";
        modalPreguntaSeguridad.style.display = "flex";
    }

    if (evento.target.classList.contains("btn-editar")) {
        categoriaSeleccionada = evento.target.dataset.categoria;
        tipoCategoriaSeleccionada = "ingresos";
        inputCategoria.value = categoriaSeleccionada;
        modalCategoria.style.display = "flex";
        inputCategoria.focus();
    }
});

contenedorEgresos.addEventListener("click", (evento) => {
    if (evento.target.classList.contains("btn-borrar")) {
        categoriaSeleccionada = evento.target.dataset.categoria;
        tipoCategoriaSeleccionada = "egresos";
        modalPreguntaSeguridad.style.display = "flex";
    }

    if (evento.target.classList.contains("btn-editar")) {
        categoriaSeleccionada = evento.target.dataset.categoria;
        tipoCategoriaSeleccionada = "egresos";
        inputCategoria.value = categoriaSeleccionada;
        modalCategoria.style.display = "flex";
        inputCategoria.focus();
    }
});

btnBorrarDefinitavemnte.addEventListener("click", () => {
    if (tipoCategoriaSeleccionada === "ingresos") {
        categoriasIngresos = categoriasIngresos.filter(categoria => categoria !== categoriaSeleccionada);
        localStorage.setItem("categoriasIngresos", JSON.stringify(categoriasIngresos));
    }
    else if (tipoCategoriaSeleccionada === "egresos") {
        categoriasEgresos = categoriasEgresos.filter(categoria => categoria !== categoriaSeleccionada);
        localStorage.setItem("categoriasEgresos", JSON.stringify(categoriasEgresos));
    }

    modalPreguntaSeguridad.style.display = "none";
    cargarCategorias();
    categoriaSeleccionada = "";
    tipoCategoriaSeleccionada = "";
});

btnCerrarModalSeguridad.addEventListener("click", () => {
    modalPreguntaSeguridad.style.display = "none";
    categoriaSeleccionada = "";
    tipoCategoriaSeleccionada = "";

});

btnCancelarModalSeguridad.addEventListener("click", () =>{
    modalPreguntaSeguridad.style.display = "none";
    categoriaSeleccionada = "";
    tipoCategoriaSeleccionada = "";
});

function actualizarSombras(contenedor) {
    const arriba = contenedor.scrollTop > 0;
    const abajo = 
        contenedor.scrollTop + contenedor.clientHeight < contenedor.scrollHeight - 1;

    contenedor.classList.toggle("sombra-arriba", arriba);
    contenedor.classList.toggle("sombra-abajo", abajo);
}

contenedorIngresos.addEventListener("scroll", () => {
    actualizarSombras(contenedorIngresos);
});

contenedorEgresos.addEventListener("scroll", () => {
    actualizarSombras(contenedorEgresos);
});

actualizarSombras(contenedorIngresos);
actualizarSombras(contenedorEgresos);

cargarCategorias()