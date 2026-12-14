const alumnos = [
{ nombre: "Begoña", notas: [7, 8, 6] },
{ nombre: "Juanma", notas: [4, 5, 3] },
{ nombre: "Lucía", notas: [5, 4, 6] }
];

for (const {nombre, notas} of alumnos)
{
    let acum = 0;
    for (let index = 0; index < notas.length; index++) 
    {
        acum+= notas[index];
    }
    let media = acum / notas.length;
    console.log("nombre:" + nombre + " media:"+media+ ((media>=5)?" APROBADO":" SUSPENSO") );

}