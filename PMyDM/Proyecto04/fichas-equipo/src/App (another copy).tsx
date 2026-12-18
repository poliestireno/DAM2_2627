const personas = [
  { id: 1, nombre: "Marta López", rol: "Diseñadora UX",
    foto: "https://i.pravatar.cc/150?img=1",destacado:true },
  { id: 2, nombre: "Carlos Ruiz", rol: "Desarrollador backend",
    foto: "https://i.pravatar.cc/150?img=12" },
  { id: 3, nombre: "Elena Gómez", rol: "Product manager",
    foto: "https://i.pravatar.cc/150?img=5" },
  { id: 4, nombre: "Pablo Sanz", rol: "QA tester",
    foto: "https://i.pravatar.cc/150?img=8" },
];


type TarjetaPerfilProps = {
  nombre: string;
  rol: string;
  foto: string;
  destacado?: boolean;
};
function TarjetaPerfil({ nombre, rol, foto, destacado }: TarjetaPerfilProps)
{
    return (
    <div className="tarjeta">
      <img src={foto} alt={nombre} width={80} height={80} />
      <h3>{nombre}{destacado && <span>⭐</span>}</h3>
      <p>{rol}</p>
    </div>
  );
}
function ListaPerfiles() 
{
  return (
      <div className = "lista">
        {
          personas.map((persona) => 
          (
            <TarjetaPerfil
            key={persona.id}
            nombre={persona.nombre}
            rol={persona.rol}
            foto={persona.foto}
            destacado={persona.destacado}
            />
          )
        )
        }
      </div>
  );
}

export default function App()
{
  return <> <ListaPerfiles />
         </> 
}
