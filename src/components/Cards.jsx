import { useState } from "react";

function Cards() {
  const deportes1 = [
    {
      titulo: "Fútbol",
      desc: "Deporte de equipo con 11 jugadores.",
      extra: "Se juega con un balón y el objetivo es marcar goles."
    },
    {
      titulo: "Baloncesto",
      desc: "Deporte de equipo con 5 jugadores.",
      extra: "Se juega con un balón y el objetivo es encestar."
    },
    {
      titulo: "Tenis",
      desc: "Deporte individual o por parejas.",
      extra: "Se juega con raqueta y pelota en una cancha dividida por una red."
    }
  ];

  const deportes2 = [
    {
      titulo: "Natación",
      desc: "Deporte acuático individual.",
      extra: "Se compite en diferentes estilos: libre, espalda, pecho y mariposa."
    },
    {
      titulo: "Ciclismo",
      desc: "Deporte sobre ruedas.",
      extra: "Incluye rutas en carretera, montaña y pista."
    },
    {
      titulo: "Atletismo",
      desc: "Conjunto de disciplinas deportivas.",
      extra: "Incluye carreras, saltos, lanzamientos y marcha."
    }
  ];

  const [mostrarExtra, setMostrarExtra] = useState({});
  const [juegoDeportes, setJuegoDeportes] = useState(1);

  const deportes = juegoDeportes === 1 ? deportes1 : deportes2;

  function toggleExtra(indice) {
    setMostrarExtra((prev) => ({
      ...prev,
      [indice]: !prev[indice]
    }));
  }

  function cambiarDeportes() {
    setJuegoDeportes(juegoDeportes === 1 ? 2 : 1);
    setMostrarExtra({});
  }

  return (
    <section className="cards">
      {deportes.map((dep, i) => (
        <div className="card" key={i}>
          <h3>{dep.titulo}</h3>
          <p>{dep.desc}</p>
          {mostrarExtra[i] && <p className="extra">{dep.extra}</p>}
          <button onClick={() => toggleExtra(i)}>
            {mostrarExtra[i] ? "Ver menos" : "Ver más"}
          </button>
        </div>
      ))}
      <div className="btn-cambiar-container">
        <button className="btn-cambiar" onClick={cambiarDeportes}>
          Cambiar deportes
        </button>
      </div>
    </section>
  );
}

export default Cards;
