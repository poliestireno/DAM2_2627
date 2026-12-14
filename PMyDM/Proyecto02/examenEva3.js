const fichar = (jugador) => new Promise (
(resolve, reject) => {
if (jugador.esCrack) resolve("Ficha");
else reject("Don Nadie");
}
);
async function probar() 
{
    let mensaje = "";
    try {
        mensaje = await fichar ({esCrack: true});
    } catch (error) {
        mensaje = "ERROR";
    }
    return mensaje;
}

console.log(await probar());