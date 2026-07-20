function calcularPrecio(precioUnitario, cantidad) { 
    const total = precioUnitario * cantidad;
    return total;
}   
console.log(calcularPrecio (5, 2)); // Devuelve 150
console.log(calcularPrecio (3, 4)); // Devuelve 12
console.log(calcularPrecio (7, 1)); // Devuelve 70

//UNA FUNCIÓN QUE DECIDE 

function puedeReservar(cantidad) {
    if (cantidad <= 2) {
        return true;
    } else {
        return false;
    }
}
if (puedeReservar(5)) {
    console.log("Reserva confirmada.");         
    } else {
        console.log("Lo siento, maximo dos tazas por persona.");
}

