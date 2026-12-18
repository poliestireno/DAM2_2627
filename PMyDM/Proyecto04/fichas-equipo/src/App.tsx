import { useState } from "react";


function Publicacion() {

  const [likes, setLikes] = useState(0);
  const [guardada, setGuardada] = useState(false);
  const [comentario,setComentario] = useState ("");
  const [comentarios, setComentarios] = useState<string[]>([]);

  function publicar()
  {
    setComentarios([...comentarios,comentario]);
    setComentario("");
  }


  return (
    <div>
      <h2>Mi primera publicación</h2>
      <p>Hoy aprendo React en clase.</p>
      <p>👍 {likes} me gusta</p>
      <button onClick={() => setLikes(likes + 1)}>
        Me gusta
      </button>
        {likes>0 && <p>a la gente le gusta</p>}
      <button onClick={()=>setGuardada(!guardada)}>
        {guardada ? "GUARDADA":"GUARDAR"}
      </button>
      {guardada && <p>Está guardada</p>}

      <h3>Comentarios</h3>
      <input type="text" value={comentario}
             onChange={(e) => setComentario(e.target.value)} />

      <button onClick={publicar}>Vamos a Publicar</button>
      {comentarios.length === 0 && <p>Se el primero en comentar</p>}
      <ul>
        {comentarios.map((c,i)=>(<li key={i}>{c}</li>))}
      </ul>

    </div>
  );
}

export default function App() {
  return <Publicacion />;
}

