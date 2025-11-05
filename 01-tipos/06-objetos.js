let nombre = "Tanjiro";
let anime = "Demon Slayer";
let edad = 16;

let personajes = {
  nombre: "Tanjiro",
  anime: "Demon slayer",
  edad: 16,
};
console.log(personajes);
console.log(personajes.nombre);
console.log(personajes["anime"]);

personajes.edad = 13;

let llave = "edad";
personajes[llave] = 16;

delete personajes.anime;

console.log(personajes);
