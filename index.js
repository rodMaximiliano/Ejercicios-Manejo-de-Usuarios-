
import usuarios from "./usuarios.js";
/* console.log(usuarios); */

console.log("");
console.log("----------------- Ejercicio 1 -----------------");
console.log("");

/* 1. Obtener los usuarios activos
Enunciado: Crear una función que devuelva todos los usuarios que estén activos (activo: true). */

function recibirUsuariosActivos(usuarios) {
    /* return usuarios.filter(function(ausuario)) {
        return usuarios.activo === true
    } */
    return usuarios.filter(usuario => usuario.activo)
}

const activos = recibirUsuariosActivos(usuarios)
console.log(activos);

console.log("");
console.log("----------------- Ejercicio 2 -----------------");
console.log("");

/* 2. Listar nombres y ciudades
Enunciado: Crear una función que devuelva un array con strings del tipo: "Nombre - Ciudad". */

function recibirNombreCiudad(usuarios) {
    return usuarios.map(usuario => {
        return `${usuario.nombre} - ${usuario.domicilio.ciudad}`
    })
}

const nombreCiudad = recibirNombreCiudad(usuarios)
console.log(nombreCiudad);

console.log("");
console.log("----------------- Ejercicio 3 -----------------");
console.log("");

/* 3. Agrupar usuarios por ciudad
Enunciado: Crear una función que agrupe los usuarios por ciudad. El resultado debe ser un objeto 
cuyas claves sean las ciudades y los valores arrays con los nombres de los usuarios que viven allí. */

function usuariosPorCiudad(usuarios) {
    
    return usuarios.reduce((grupo, usuario) => {

        /* Traer ciudad con destructuracion */
        const {nombre, domicilio: {ciudad} } = usuario

        /* Si la ciudad no tiene creado un apartado se crea uno */
        if (!grupo[ciudad]) {
            grupo[ciudad] = []
        }

        /* Pushear al nuevo grupo de la ciudad el nombre  */
        grupo[ciudad].push(nombre)
        
        return grupo
        
        /* Las llaves es como para que no pare algoasi */
    }, {})

}

const ciudadUsuarios = usuariosPorCiudad(usuarios)
console.log(ciudadUsuarios);

console.log("");
console.log("----------------- Ejercicio 4 -----------------");
console.log("");

/* 4. Calcular el promedio de edad de los usuarios activos
Enunciado: Crear una función que calcule el promedio de edad de los usuarios que están activos. */


function promedioEdadActivos(usuarios) {

        /* Uso la logica del ejercicio 1 */
        const activosPromedio = usuarios.filter(usuario => usuario.activo)

        /* Destructuro la edad y devuelvo la suma */
        const sumaEdades = activosPromedio.reduce((acumulador, usuario) => {
            const { edad } = usuario
            return acumulador + edad
        }, 0)

        return sumaEdades / activosPromedio.length

}

console.log(promedioEdadActivos(usuarios));

console.log("");
console.log("-----------------------------------------------");
console.log("");
