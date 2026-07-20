//Cupo maximo 8

const cupoCata = 8;
const inscritos = 8;
// Si hay 8 o más inscritos devuelve un mensaje indicando que la cata está llena, de lo contrario indica que aún hay cupo disponible.

if (cupoCata > inscritos) {
    console.log("Aún hay cupo disponible para la cata.");
} else {
    console.log("Lo siento, la cata está llena.");
}