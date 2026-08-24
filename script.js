const btnAgregarCategoriaIngresos = document.getElementById("btn-agregar-categoria-ingresos");
const btnAgregarCategoriaEgresos = document.getElementById("btn-agregar-categoria-egresos");
const modalSumarCategoria = document.getElementById("modal-sumar-categoria");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
const tituloModal = document.getElementById("titulo-modal");
const btnAgregarModal = document.getElementById("btn-confirmar-categoria");
const btnCancelarModal = document.getElementById("btn-cancelar-modal");
const selectCategoria = document.getElementById("categoria");
const totalIngresosTabla = document.getElementById("total-ingresos-tabla");
const totalEgresosTabla = document.getElementById("total-egresos-tabla");
const categoriasIngresos = JSON.parse(localStorage.getItem("categoriasIngresos")) || [];
const categoriasEgresos = JSON.parse(localStorage.getItem("categoriasEgresos")) || [];
const inputMes = document.getElementById("mes-seleccionado");
let datosMensuales = JSON.parse(localStorage.getItem("datosMensuales")) || {};
const contenedorCategoriasIngresos = document.getElementById("contenedor-categorias-ingresos");
const contenedorCategoriasEgresos = document.getElementById("contenedor-categorias-egresos");
const btnAgregarSubCategoria = document.getElementsByClassName("btn-agregar-subcategoria");
const formatoARS = new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", minimumFractionDigits: 0, maximumFractionDigits: 2});
let categoriaElegida = "";
let tipoCategoria = "";
let mesActual = "";
const resultadoHeader = document.getElementById("resultado-header");
const resultadoTitulo = document.getElementById("resultado-titulo");
const resultadoMonto = document.getElementById("resultado-monto");
const resultadoFlecha = document.getElementById("resultado-flecha");
/*------------------------------------------------------------------------------------*/
const modalResultado = document.getElementById("modal-resultado");
const btnCerrarResultado = document.getElementById("btn-cerrar-resultado");
const btnCerrarResultadoFooter = document.getElementById("btn-cerrar-resultado-footer");
const resultadoPrincipal = document.getElementById("resultado-principal");
const resultadoModalTitulo = document.getElementById("resultado-modal-titulo");
const resultadoModalMonto = document.getElementById("resultado-modal-monto");
const modalTotalIngresos = document.getElementById("modal-total-ingresos");
const modalTotalEgresos = document.getElementById("modal-total-egresos");
const modalResultadoLabel = document.getElementById("modal-resultado-label");
const modalResultadoFinal = document.getElementById("modal-resultado-final");
resultadoHeader.addEventListener("click", () => {
    actualizarResultadoGeneral();
    modalResultado.style.display = "flex";
});
btnCerrarResultado.addEventListener("click", () => {
    modalResultado.style.display = "none";
});
btnCerrarResultadoFooter.addEventListener("click", () => {
    modalResultado.style.display = "none";
});
modalResultado.addEventListener("click", (e) => {
    if (e.target === modalResultado) {
        modalResultado.style.display = "none";
    }
});

function obtenerMesActual() {
    const fecha = new Date();
    const año = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    return `${año}-${mes}`;
}

function inicializarMes() {
    mesActual = obtenerMesActual();
    inputMes.value = mesActual;
    cargarMes(mesActual);
}

function crearMesSiNoExiste(mes) {
    if (!datosMensuales[mes]) {
        datosMensuales[mes] = {
            ingresos: [],
            egresos: []
        };
        localStorage.setItem(
            "datosMensuales",
            JSON.stringify(datosMensuales)
        );
    }
}

function guardarDatosMes() {
    if (!mesActual) return;
    crearMesSiNoExiste(mesActual);
    const datosMes = {
        ingresos: [],
        egresos: []
    };
    // ==================================================
    // INGRESOS
    // ==================================================
    const categoriasIngresosDOM =
        contenedorCategoriasIngresos.querySelectorAll(".categoria");
    categoriasIngresosDOM.forEach(categoria => {
        const nombreCategoria =
            categoria.querySelector(".nombre-categoria").textContent;
        const subcategorias = [];
        const subcategoriasDOM =
            categoria.querySelectorAll(".sub-categoria-item");
        subcategoriasDOM.forEach(subcategoria => {
            const inputNombre =
                subcategoria.querySelector('input[type="text"]:not([inputmode="decimal"])');
            const inputMonto =
                subcategoria.querySelector(".input-number-ingresos");
            if (!inputNombre || !inputMonto) return;
            const nombre = inputNombre.value.trim();
            let monto = inputMonto.value
                .replace(/\$/g, "")
                .replace(/\s/g, "")
                .replace(/\./g, "")
                .replace(",", ".");
            monto = Number(monto);
            subcategorias.push({
                nombre: nombre,
                monto: isNaN(monto) ? 0 : monto
            });
        });
        datosMes.ingresos.push({
            categoria: nombreCategoria,
            subcategorias: subcategorias
        });
    });
    // ==================================================
    // EGRESOS
    // ==================================================
    const categoriasEgresosDOM =
        contenedorCategoriasEgresos.querySelectorAll(".categoria");
    categoriasEgresosDOM.forEach(categoria => {
        const nombreCategoria =
            categoria.querySelector(".nombre-categoria").textContent;
        const subcategorias = [];
        const subcategoriasDOM =
            categoria.querySelectorAll(".sub-categoria-item");
        subcategoriasDOM.forEach(subcategoria => {
            const inputNombre =
                subcategoria.querySelector('input[type="text"]:not([inputmode="decimal"])');
            const inputMonto =
                subcategoria.querySelector(".input-number-egresos");
            if (!inputNombre || !inputMonto) return;
            const nombre = inputNombre.value.trim();
            let monto = inputMonto.value
                .replace(/\$/g, "")
                .replace(/\s/g, "")
                .replace(/\./g, "")
                .replace(",", ".");
            monto = Number(monto);
            subcategorias.push({
                nombre: nombre,
                monto: isNaN(monto) ? 0 : monto
            });
        });
        datosMes.egresos.push({
            categoria: nombreCategoria,
            subcategorias: subcategorias
        });
    });
    // ==================================================
    // GUARDAR EN LOCALSTORAGE
    // ==================================================
    datosMensuales[mesActual] = datosMes;
    localStorage.setItem(
        "datosMensuales",
        JSON.stringify(datosMensuales)
    );
    console.log("Datos guardados:", datosMensuales);
}

function cargarMes(mes) {
    crearMesSiNoExiste(mes);
    contenedorCategoriasIngresos.innerHTML = "";
    contenedorCategoriasEgresos.innerHTML = "";
    const datosMes = datosMensuales[mes];
    console.log("Cargando mes:", mes);
    console.log("Datos:", datosMes);
    // ==================================================
    // CARGAR INGRESOS
    // ==================================================
    datosMes.ingresos.forEach(categoria => {
        contenedorCategoriasIngresos.insertAdjacentHTML("beforeend", `
            <div class="categoria abierta">
                <div class="categoria-header">
                    <p>
                        <span class="items-categoria item-categoria-ingresos abierto">➤</span>
                        <span class="nombre-categoria">
                            ${categoria.categoria}
                        </span>
                    </p>
                    <div class="categoria-header-derecha">
                        <p class="precio-total precio-total-ingresos">
                            $ 0
                        </p>
                        <button
                            class="btn-borrar-categoria"
                            title="Eliminar categoría">
                            🗑
                        </button>
                    </div>
                </div>
                <div class="sub-categoria"></div>
                <button class="btn-agregar-subcategoria btn-agregar-subcategoria-ingresos">
                    +
                </button>
            </div>
        `);
        const categoriaDOM =
            contenedorCategoriasIngresos.lastElementChild;
        const subCategoriaDOM =
            categoriaDOM.querySelector(".sub-categoria");
        categoria.subcategorias.forEach(subcategoria => {
            subCategoriaDOM.insertAdjacentHTML("beforeend", `
                <div class="sub-categoria-item">
                    <span class="item-sub-categoria item-sub-categoria-ingresos">
                        ●
                    </span>
                    <input
                        type="text"
                        placeholder="Nombre..."
                        autocomplete="off"
                        value="${subcategoria.nombre}">
                    <input
                        class="input-number-ingresos"
                        type="text"
                        inputmode="decimal"
                        placeholder="Ej.: 15.000"
                        autocomplete="off"
                        value="${formatoARS.format(subcategoria.monto)}">
                    <button class="btn-borrar-subcategoria">
                        🗑
                    </button>
                </div>
            `);
        });
        actualizarTotalCategoria(categoriaDOM);
    });
    // ==================================================
    // CARGAR EGRESOS
    // ==================================================
    datosMes.egresos.forEach(categoria => {
        contenedorCategoriasEgresos.insertAdjacentHTML("beforeend", `
            <div class="categoria abierta">
                <div class="categoria-header">
                    <p>
                        <span class="items-categoria item-categoria-egresos abierto">➤</span>
                        <span class="nombre-categoria">
                            ${categoria.categoria}
                        </span>
                    </p>
                    <div class="categoria-header-derecha">
                        <p class="precio-total precio-total-egresos">
                            $ 0
                        </p>
                        <button
                            class="btn-borrar-categoria"
                            title="Eliminar categoría">
                            🗑
                        </button>
                    </div>
                </div>
                <div class="sub-categoria"></div>
                <button class="btn-agregar-subcategoria btn-agregar-subcategoria-egresos">
                    +
                </button>
            </div>
        `);
        const categoriaDOM =
            contenedorCategoriasEgresos.lastElementChild;
        const subCategoriaDOM =
            categoriaDOM.querySelector(".sub-categoria");
        categoria.subcategorias.forEach(subcategoria => {
            subCategoriaDOM.insertAdjacentHTML("beforeend", `
                <div class="sub-categoria-item">
                    <span class="item-sub-categoria item-sub-categoria-egresos">
                        ●
                    </span>
                    <input
                        type="text"
                        placeholder="Nombre..."
                        autocomplete="off"
                        value="${subcategoria.nombre}">
                    <input
                        class="input-number-egresos"
                        type="text"
                        inputmode="decimal"
                        placeholder="Ej.: 15.000"
                        autocomplete="off"
                        value="${formatoARS.format(subcategoria.monto)}">
                    <button class="btn-borrar-subcategoria">
                        🗑
                    </button>
                </div>
            `);
        });
        actualizarTotalCategoria(categoriaDOM);
    });
    // ==================================================
    // ACTUALIZAR RESULTADO
    // ==================================================
    actualizarResultadoGeneral();
    actualizarSombraScroll(contenedorCategoriasIngresos);
    actualizarSombraScroll(contenedorCategoriasEgresos);
}

inputMes.addEventListener("change", () => {
    const mesSeleccionado = inputMes.value;
    if (!mesSeleccionado) return;
    // Guardamos el mes que estaba abierto
    if (mesActual) {
        guardarDatosMes();
    }
    // Cambiamos al nuevo mes
    mesActual = mesSeleccionado;
    // Cargamos sus datos
    cargarMes(mesActual);
});

btnAgregarCategoriaIngresos.addEventListener("click", () => {
    modalSumarCategoria.style.display = "flex";
    tituloModal.textContent = "Agregar Categoria de Ingresos";
    tituloModal.style.color = "#18a35d";
    tipoCategoria = "ingresos";
    cargarCategoriasInput(categoriasIngresos);
});

btnAgregarCategoriaEgresos.addEventListener("click", () => {
    modalSumarCategoria.style.display = "flex";
    tituloModal.textContent = "Agregar Categoria de Egresos";
    tituloModal.style.color = "#ef4444";
    tipoCategoria = "egresos";
    cargarCategoriasInput(categoriasEgresos);
});

btnCerrarModal.addEventListener("click", () => {
    modalSumarCategoria.style.display = "none";
});

btnCancelarModal.addEventListener("click", () => {
    modalSumarCategoria.style.display = "none";
});

btnAgregarModal.addEventListener("click", () => {
    categoriaElegida = selectCategoria.value;

    if (categoriaElegida === ""){
        alert("Debes seleccionar por lo menos una categoria.")
        return;
    }

    modalSumarCategoria.style.display = "none";
    cargarCategoriasTabla(categoriaElegida);
});

function cargarCategoriasInput(categorias) {
    selectCategoria.innerHTML = `
        <option value="">Seleccionar categoría...</option>
    `;

    const categoriasAgregadas = tipoCategoria === "ingresos"
        ? contenedorCategoriasIngresos.querySelectorAll(".categoria")
        : contenedorCategoriasEgresos.querySelectorAll(".categoria");

    const nombresCategoriasAgregadas = Array.from(categoriasAgregadas).map(categoria => categoria.querySelector(".nombre-categoria").textContent);

    categorias.forEach(categoria => {
        if (!nombresCategoriasAgregadas.includes(categoria)) {
            const option = document.createElement("option");
            option.value = categoria;
            option.textContent = categoria;
            selectCategoria.appendChild(option);
        }
    });
}

function cargarCategoriasTabla(categoriaElegida){
    if (tipoCategoria === "ingresos"){
        contenedorCategoriasIngresos.insertAdjacentHTML("beforeend", `
            <div class="categoria abierta">
                <div class="categoria-header">
                    <p>
                        <span class="items-categoria item-categoria-ingresos abierto">➤</span>
                        <span class="nombre-categoria">${categoriaElegida}</span>
                    </p>
                    <div class="categoria-header-derecha">
                        <p class="precio-total precio-total-ingresos">$ 0</p>
                        <button class="btn-borrar-categoria" title="Eliminar categoría">🗑</button>
                    </div>
                </div>
                <div class="sub-categoria"></div>
                <button class="btn-agregar-subcategoria btn-agregar-subcategoria-ingresos">+</button>
            </div>
        `);
    }else if(tipoCategoria === "egresos"){
        contenedorCategoriasEgresos.insertAdjacentHTML("beforeend", `
            <div class="categoria abierta">
                <div class="categoria-header">
                    <p>
                        <span class="items-categoria item-categoria-egresos abierto">➤</span>
                        <span class="nombre-categoria">${categoriaElegida}</span>
                    </p>
                    <div class="categoria-header-derecha">
                        <p class="precio-total precio-total-egresos">$ 0</p>
                        <button class="btn-borrar-categoria" title="Eliminar categoría">🗑</button>
                    </div>
                </div>
                <div class="sub-categoria"></div>
                <button class="btn-agregar-subcategoria btn-agregar-subcategoria-egresos">+</button>
            </div>
        `);
    }
    actualizarResultadoGeneral();
    guardarDatosMes();
}

contenedorCategoriasIngresos.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-agregar-subcategoria")){
        const categoria = e.target.closest(".categoria");
        const subCategoria = categoria.querySelector(".sub-categoria");
        subCategoria.insertAdjacentHTML("beforeend", `
            <div class="sub-categoria-item">
                <span class="item-sub-categoria item-sub-categoria-ingresos">●</span>
                <input type="text" placeholder="Nombre..." autocomplete="off">
                <input class="input-number-ingresos" type="text" inputmode="decimal" placeholder="Ej.: 15.000" autocomplete="off">
                <button class="btn-borrar-subcategoria">🗑</button>
            </div>
        `);
        const nuevoItem = subCategoria.lastElementChild;
        const inputTexto = nuevoItem.querySelector('input[type="text"]');
        inputTexto.focus();
        guardarDatosMes();
    }

    if (e.target.classList.contains("btn-borrar-subcategoria")) {
        const categoria = e.target.closest(".categoria");
        e.target.parentElement.remove();
        actualizarTotalCategoria(categoria);
        actualizarResultadoGeneral();
        guardarDatosMes();
    }

    if (e.target.classList.contains("btn-borrar-categoria")) {
        const categoria = e.target.closest(".categoria");
        categoria.remove();
        actualizarResultadoGeneral();
        guardarDatosMes();
        return;
    }

    if (e.target.closest(".categoria-header")) {
        const categoria = e.target.closest(".categoria");
        const flecha = categoria.querySelector(".items-categoria");
        categoria.classList.toggle("abierta");
        flecha.classList.toggle("abierto");
    }
});

contenedorCategoriasEgresos.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-agregar-subcategoria")) {
        const categoria = e.target.closest(".categoria");
        const subCategoria = categoria.querySelector(".sub-categoria");
        subCategoria.insertAdjacentHTML("beforeend", `
            <div class="sub-categoria-item">
                <span class="item-sub-categoria item-sub-categoria-egresos">●</span>
                <input type="text" placeholder="Nombre..." autocomplete="off">
                <input class="input-number-egresos" type="text" inputmode="decimal" placeholder="Ej.: 15.000" autocomplete="off">
                <button class="btn-borrar-subcategoria">🗑</button>
            </div>
        `);
        const nuevoItem = subCategoria.lastElementChild;
        const inputTexto = nuevoItem.querySelector('input[type="text"]');
        inputTexto.focus();
        guardarDatosMes();
    }

    if (e.target.classList.contains("btn-borrar-subcategoria")) {
        const categoria = e.target.closest(".categoria");
        e.target.parentElement.remove();
        actualizarTotalCategoria(categoria);
        actualizarResultadoGeneral();
        guardarDatosMes();
    }

    if (e.target.classList.contains("btn-borrar-categoria")) {
        const categoria = e.target.closest(".categoria");
        categoria.remove();
        actualizarResultadoGeneral();
        guardarDatosMes();
        return;
    }

    if (e.target.closest(".categoria-header")) {
    const categoria = e.target.closest(".categoria");
    const flecha = categoria.querySelector(".items-categoria");
    categoria.classList.toggle("abierta");
    flecha.classList.toggle("abierto");
}
});

contenedorCategoriasIngresos.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.type === "text") {
        // Si estamos en el nombre
        if (!e.target.classList.contains("input-number-ingresos")) {
            const subCategoriaItem = e.target.parentElement;
            const inputNumero = subCategoriaItem.querySelector(".input-number-ingresos");
            inputNumero.focus();
        }
        // Si estamos en el monto
        else {
            const categoria = e.target.closest(".categoria");
            const botonAgregar = categoria.querySelector(".btn-agregar-subcategoria");
            botonAgregar.click();
        }
    }
});

contenedorCategoriasEgresos.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.type === "text") {
        // Si estamos en el nombre
        if (!e.target.classList.contains("input-number-egresos")) {
            const subCategoriaItem = e.target.parentElement;
            const inputNumero = subCategoriaItem.querySelector(".input-number-egresos");
            inputNumero.focus();
        }
        // Si estamos en el monto
        else {
            const categoria = e.target.closest(".categoria");
            const botonAgregar = categoria.querySelector(".btn-agregar-subcategoria");
            botonAgregar.click();
        }
    }
});

contenedorCategoriasIngresos.addEventListener("focusout", (e) => {
    if (e.target.type === "text" && !e.target.classList.contains("input-number-ingresos")) {
        e.target.value = ponerMayusculaInicial(e.target.value);
    }

    if (e.target.classList.contains("input-number-ingresos")) {
        if (e.target.value !== "") {
            e.target.value = formatearARS(e.target.value);
        }
    }
});

contenedorCategoriasEgresos.addEventListener("focusout", (e) => {
    if (e.target.type === "text" && !e.target.classList.contains("input-number-egresos")) {
        e.target.value = ponerMayusculaInicial(e.target.value);
    }

    if (e.target.classList.contains("input-number-egresos")) {
        if (e.target.value !== "") {
            e.target.value = formatearARS(e.target.value);
        }
    }
});

contenedorCategoriasIngresos.addEventListener("focusin", (e) => {
    if (e.target.classList.contains("input-number-ingresos")) {
        e.target.value = quitarFormatoARS(e.target.value);
    }
});

contenedorCategoriasEgresos.addEventListener("focusin", (e) => {
    if (e.target.classList.contains("input-number-egresos")) {
        e.target.value = quitarFormatoARS(e.target.value);
    }
});

contenedorCategoriasIngresos.addEventListener("input", (e) => {
    if (e.target.classList.contains("input-number-ingresos")) {
        e.target.value = formatearNumero(e.target.value);
    }
});

contenedorCategoriasEgresos.addEventListener("input", (e) => {
    if (e.target.classList.contains("input-number-egresos")) {
        e.target.value = formatearNumero(e.target.value);
    }
});

contenedorCategoriasIngresos.addEventListener("input", (e) => {
    if (e.target.classList.contains("input-number-ingresos")) {
        const categoria = e.target.closest(".categoria");
        actualizarTotalCategoria(categoria);
        actualizarResultadoGeneral();
        guardarDatosMes();
    }
});

contenedorCategoriasIngresos.addEventListener("input", (e) => {
    if (
        e.target.type === "text" &&
        !e.target.classList.contains("input-number-ingresos")
    ) {
        guardarDatosMes();
    }
});

contenedorCategoriasEgresos.addEventListener("input", (e) => {
    if (e.target.classList.contains("input-number-egresos")) {
        const categoria = e.target.closest(".categoria");
        actualizarTotalCategoria(categoria);
        actualizarResultadoGeneral();
        guardarDatosMes();
    }
});

contenedorCategoriasEgresos.addEventListener("input", (e) => {
    if (
        e.target.type === "text" &&
        !e.target.classList.contains("input-number-egresos")
    ) {
        guardarDatosMes();
    }
});

function actualizarTotalCategoria(categoria) {
    const inputs = categoria.querySelectorAll('input[inputmode="decimal"]');

    let total = 0;

    inputs.forEach(input => {
        let valor = input.value;
        // Sacamos $, espacios y puntos
        valor = valor
            .replace(/\$/g, "")
            .replace(/\s/g, "")
            .replace(/\./g, "")
            .replace(",", ".");
        const numero = Number(valor);
        if (!isNaN(numero)) {
            total += numero;
        }
    });
    const precioTotal = categoria.querySelector(".precio-total");
    precioTotal.textContent = formatoARS.format(total);
}

function formatearNumero(valor) {
    valor = valor.replace(/[^\d,]/g, "");
    const partes = valor.split(",");
    let parteEntera = partes[0];
    const parteDecimal = partes[1];
    parteEntera = parteEntera.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    if (parteDecimal !== undefined) {
        return `${parteEntera},${parteDecimal.slice(0, 2)}`;
    }
    return parteEntera;
}

function quitarFormatoARS(valor) {
    return valor
        .replace(/\$/g, "")
        .replace(/\s/g, "")
        .replace(/\./g, "")
        .replace(",", ".");
}

function ponerMayusculaInicial(texto) {
    return texto
        .toLowerCase()
        .replace(/\b\w/g, letra => letra.toUpperCase());
}

function formatearARS(valor) {
    const numero = Number(valor.replace(/\./g, "").replace(",", "."));
    if (isNaN(numero)) {
        return "";
    }

    return new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", minimumFractionDigits: 0, maximumFractionDigits: 2}).format(numero);
}

function actualizarSombraScroll(contenedor) {
    // ¿Hay contenido arriba?
    const hayContenidoArriba = contenedor.scrollTop > 0;

    // ¿Hay contenido abajo?
    const hayContenidoAbajo =
        contenedor.scrollTop + contenedor.clientHeight < contenedor.scrollHeight - 1;

    contenedor.classList.toggle("sombra-arriba", hayContenidoArriba);
    contenedor.classList.toggle("sombra-abajo", hayContenidoAbajo);
}

contenedorCategoriasIngresos.addEventListener("scroll", () => {
    actualizarSombraScroll(contenedorCategoriasIngresos);
});

contenedorCategoriasEgresos.addEventListener("scroll", () => {
    actualizarSombraScroll(contenedorCategoriasEgresos);
});

function actualizarResultadoGeneral() {
    let totalIngresos = 0;
    let totalEgresos = 0;
    // ================= INGRESOS =================
    const categoriasIngresos = contenedorCategoriasIngresos.querySelectorAll(".categoria");
    categoriasIngresos.forEach(categoria => {
        const inputs = categoria.querySelectorAll(".input-number-ingresos");
        inputs.forEach(input => {
            let valor = input.value;
            valor = valor
                .replace(/\$/g, "")
                .replace(/\s/g, "")
                .replace(/\./g, "")
                .replace(",", ".");
            const numero = Number(valor);
            if (!isNaN(numero)) {
                totalIngresos += numero;
            }
        });
    });

    // ================= EGRESOS =================
    const categoriasEgresos = contenedorCategoriasEgresos.querySelectorAll(".categoria");
    categoriasEgresos.forEach(categoria => {
        const inputs = categoria.querySelectorAll(".input-number-egresos");
        inputs.forEach(input => {
            let valor = input.value;
            valor = valor
                .replace(/\$/g, "")
                .replace(/\s/g, "")
                .replace(/\./g, "")
                .replace(",", ".");
            const numero = Number(valor);
            if (!isNaN(numero)) {
                totalEgresos += numero;
            }
        });
    });

    // ================= RESULTADO =================
    const resultado = totalIngresos - totalEgresos;
    totalIngresosTabla.textContent = formatoARS.format(totalIngresos);
    totalEgresosTabla.textContent = formatoARS.format(totalEgresos);
    // ==================================================
    // ACTUALIZAR BOTÓN DEL HEADER
    // ==================================================
    resultadoMonto.textContent = formatoARS.format(Math.abs(resultado));
    // Limpiamos estados anteriores
    resultadoHeader.classList.remove("perdida");
    resultadoHeader.classList.remove("equilibrado");
    if (resultado > 0) {
        // GANANCIA
        resultadoTitulo.textContent = "Ganancia";
        resultadoFlecha.textContent = "↗";
    } else if (resultado < 0) {
        // PÉRDIDA
        resultadoTitulo.textContent = "Pérdida";
        resultadoFlecha.textContent = "↘";
        resultadoHeader.classList.add("perdida");
    } else {
        // EQUILIBRADO
        resultadoTitulo.textContent = "Equilibrado";
        resultadoFlecha.textContent = "→";
        resultadoHeader.classList.add("equilibrado");
    }
    // ==================================================
    // ACTUALIZAR MODAL
    // ==================================================
    modalTotalIngresos.textContent = formatoARS.format(totalIngresos);
    modalTotalEgresos.textContent = formatoARS.format(totalEgresos);
    resultadoModalMonto.textContent = formatoARS.format(Math.abs(resultado));
    modalResultadoFinal.textContent = formatoARS.format(Math.abs(resultado));
    // Limpiamos estados anteriores
    resultadoPrincipal.classList.remove("perdida");
    resultadoPrincipal.classList.remove("equilibrado");
    modalResultadoFinal.classList.remove("perdida");
    if (resultado > 0) {
        // GANANCIA
        resultadoModalTitulo.textContent = "GANANCIA";
        modalResultadoLabel.textContent = "Ganancia";
        resultadoPrincipal.classList.remove("perdida");
        resultadoPrincipal.classList.remove("equilibrado");
    } else if (resultado < 0) {
        // PÉRDIDA
        resultadoModalTitulo.textContent = "PÉRDIDA";
        modalResultadoLabel.textContent = "Pérdida";
        resultadoPrincipal.classList.add("perdida");
        modalResultadoFinal.classList.add("perdida");
    } else {
        // EQUILIBRADO
        resultadoModalTitulo.textContent = "EQUILIBRADO";
        modalResultadoLabel.textContent = "Resultado";
        resultadoPrincipal.classList.add("equilibrado");
    }
}

inicializarMes();
actualizarSombraScroll(contenedorCategoriasIngresos);
actualizarSombraScroll(contenedorCategoriasEgresos);
actualizarResultadoGeneral();