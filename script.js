let gastos = [];

const Informacion = document.querySelector("#Informacion");
const valor = document.querySelector("#valor");
const categoria = document.querySelector("#Categoria");
const btnAgregar = document.querySelector("#BAgregar");

const totalDia = document.querySelector("#totalDia");
const totalMes = document.querySelector("#totalMes");

const totalCategoria = document.querySelector("#totalCategoria");
const listaGastos = document.querySelector("#listaGastos");
const datosGuardados = localStorage.getItem("gastosPersonales");

if (datosGuardados) {
    gastos = JSON.parse(datosGuardados);
}

console.log(gastos);
btnAgregar.addEventListener("click", agregarGasto);

function agregarGasto() {
    const nuevoGasto = {
        informacion: Informacion.value,
        valor: Number(valor.value),
        categoria: categoria.value,
        fecha: new Date()
    };

    gastos.push(nuevoGasto);

    localStorage.setItem(
        "gastosPersonales",
        JSON.stringify(gastos)
    );

    mostrarGastos();
}



function mostrarGastos() {
    listaGastos.innerHTML = "";
    gastos.forEach((gasto, indice) => {
        listaGastos.innerHTML += `
            <div class="gasto">
                <div>
                    <h3>${gasto.Informacion}</h3>
                    <p>${gasto.categoria}</p>
                </div>
                <div>
                    <h3>$ ${gasto.valor}</h3>
                </div>
            </div>
        `;
    });
}

mostrarGastos();