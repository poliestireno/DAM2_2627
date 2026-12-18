/*export default function App() {
  return <h1>Hola, hola, adios</h1>;
}*/

function Saludo() {
  const nombre = "Ana";
  const esDeManana = new Date().getHours() < 12;

  return (
    <div className="saludo">
      <h2>Hola, {nombre}</h2>
      <p>{esDeManana ? "Buenos días" : "Buenas tardes"}</p>
    </div>
  );
}

function Lista() 
{
  const e1 = "e1";
  const e2 = "e2";
  const e3 = "e3";
  const e4 = "e4";
  const e5 = "e5";
  return (
    <div className="lista">
      <ul>
        <li>{e1}</li>
        <li>{e2}</li>
        <li>{e3}</li>
        <li>{e4}</li>
        <li>{e5}</li>
      </ul>
    </div>
  );
    
}

type TarjetaPerfilProps = {
  nombre: string;
  rol: string;
};

function TarjetaPerfil({ nombre, rol }: TarjetaPerfilProps) {
  return (
    <div className="tarjeta">
      <h3>{nombre}</h3>
      <p>{rol}</p>
    </div>
  );
}
type Terna = {
  n1: number;
  n2: number;
  n3: number;
};
function SumaMedia({ n1, n2, n3 }: Terna) {
  return (
    <div className="SumaMedia">
      <h1>Suma: {n1+n2+n3}</h1>
      <h6>Media: {(n1+n2+n3)/3}</h6>
    </div>
  );
}

const personas = [
  { id: 1, nombre: "Marta López", rol: "Diseñadora UX" },
  { id: 2, nombre: "Carlos Ruiz", rol: "Desarrollador backend" },
  { id: 3, nombre: "Elena Gómez", rol: "Product manager" },
];

function ListaPerfiles() {
  return (
    <div className="lista">
      {personas.map((persona) => (
        <TarjetaPerfil
          key={persona.id}
          nombre={persona.nombre}
          rol={persona.rol}
        />
      ))}
    </div>
  );
}



export default function App() {
  return <>
          <Saludo />
          <Lista/>
          <TarjetaPerfil nombre="T1Mx" rol="Madre"/>
          <TarjetaPerfil nombre="T3Px" rol="Hijo"/>
          <TarjetaPerfil nombre="T3Px" rol="Hijo"/>
          <SumaMedia n1={1} n2={2} n3={3}/>
          <ListaPerfiles/>
        </>;
}

