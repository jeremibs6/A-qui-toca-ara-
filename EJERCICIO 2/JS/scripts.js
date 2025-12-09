

let jugador;
let llistatJugadors = [];


function afegirJugador () {

    jugador = document.getElementById("input_nou_jugador").value;
    llistatJugadors.push(jugador);

    document.getElementById("output_llistat_jugadors").innerHTML += ` ${jugador}<br> `;

}

function next () {

    document.getElementById("output_ara_juga").innerHTML = llistatJugadors[0] 
    let temporal = llistatJugadors.shift();
    // alert(temporal);
    llistatJugadors.push(temporal);
    // alert(llistatJugadors);

    document.getElementById("output_llistat_jugadors").innerHTML="";
    for (let i = 0;i<llistatJugadors.length;i++) {
        document.getElementById("output_llistat_jugadors").innerHTML+= `${llistatJugadors[i]}<br>`;

    }
      

    
}
