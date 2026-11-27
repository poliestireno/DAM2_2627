type Pedo = {
    sonido?:string;
    olor:number;
    readonly duracion:number;   
}

const pedin : Pedo = {olor:98, duracion:2};


pedin.olor=34;
let dur = pedin.duracion;
//let tam = pedin.sonido.length;


let tam = pedin.sonido?.length ?? 30;


const data : unknown = JSON.parse('{"caca": "liquida"}');

console.log(data.caca);

if (typeof data === 'object' && data !== null && 'caca' in data) 
{
    console.log(data.caca);
}


type Post = { userId: number; id: number; title: string; body: string };

export async function obtenerPost(id: number): Promise<Post> {
  const respuesta = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const datos = await respuesta.json() as Post;
  return datos;
}

console.log(await obtenerPost(2));


function queTipoEs<T> (n : T): T
{
    if (typeof n === 'string')
        return "es un string" as T;
    else if (typeof n === 'number')
        return 404 as T;
    else
        return null as T;
}

console.log(queTipoEs(true));