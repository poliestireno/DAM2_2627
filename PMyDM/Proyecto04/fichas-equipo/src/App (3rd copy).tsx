import { useState } from "react";                       // NUEVO

function Publicacion() {
  const [likes, setLikes] = useState(0);
  const [guardada, setGuardada] = useState(false);          // NUEVO
  const [comentario, setComentario] = useState("");
  const [comentarios, setComentarios] = useState<string[]>([]); 
  function publicar() {                                          // NUEVO
    setComentarios([...comentarios, comentario]);
    setComentario("");
  }
  return (
    <div>
      <h2>Mi primera publicación</h2>
      <p>Hoy aprendo React en clase.</p>

      <p>👍 {likes} me gusta</p>
      <button onClick={() => setLikes(likes + 1)}>Me gusta</button>
        {likes > 0 && <p>🎉 ¡A la gente le gusta!</p>}

      <button onClick={() => setGuardada(!guardada)}>        {/* NUEVO */}
        {guardada ? "✓ Guardada" : "Guardar"}
      </button>
      {guardada && <p>Esta publicación está en tus guardados.</p>}
<h3>Comentarios</h3>
      <input
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
        placeholder="Escribe un comentario"
      />
      <button onClick={publicar}>Publicar</button>               {/* NUEVO */}

      {comentarios.length === 0 && <p>Sé el primero en comentar.</p>}
      <ul>
        {comentarios.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <Publicacion />;
}

export default App;