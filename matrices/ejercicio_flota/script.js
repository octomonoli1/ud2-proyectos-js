const N_FILAS = 10;
const N_COLS = 15;
const N_BARCOS = 15;

const oceano = new Array(N_FILAS);

for(let i = 0 ; i < N_FILAS ; i++){
    oceano[i] = new Array(N_COLS).fill(0);
}

// Colocar los barcos aleatoriamente
let barcos = 0;

do{
    const fila = Math.floor(Math.random()*N_FILAS);
    const columna = Math.floor(Math.random()*N_COLS);

    if(oceano[fila][columna] === 0){
        oceano[fila][columna] = 1;
        barcos++;
    }

}while(barcos < N_BARCOS);

console.table(oceano);

// Crear el océano visual
const tablero = document.getElementById("sala");

for(let i = 0 ; i < N_FILAS ; i++){
    for(let j = 0 ; j < N_COLS ; j++){

        const hueco = document.createElement("div");

        hueco.classList.add("hueco");
        hueco.id = `hueco-${i}-${j}`;

        if(oceano[i][j] === 1){
            hueco.classList.add("barco");
        }else{
            hueco.classList.add("agua");
        }

        tablero.appendChild(hueco);
    }
}

function disparar(){

    let fila = Number(prompt("Introduce la fila (1-10)"));
    let columna = Number(prompt("Introduce la columna (1-15)"));

    fila--;
    columna--;

    if(fila >= 0 && fila < N_FILAS && columna >= 0 && columna < N_COLS){

        if(oceano[fila][columna] === 1){

            oceano[fila][columna] = 2;

            document.getElementById(`hueco-${fila}-${columna}`).classList.add("impacto");

            alert("¡Barco hundido!");

            barcos--;

            if(barcos === 0){
                alert("¡Enhorabuena! ¡Has hundido todos los barcos!");
            }

        }else if(oceano[fila][columna] === 0){

            oceano[fila][columna] = 3;

            document.getElementById(`hueco-${fila}-${columna}`).classList.add("fallo");

            alert("¡Agua!");

        }else{

            alert("Ya has disparado a esta posición");

        }

    }else{

        alert("Fila o columna incorrecta");

    }
}