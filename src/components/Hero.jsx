import { useState } from "react";

function Hero() {
  const mensajes = [
    "Bienvenidos a mi página",
    "El deporte es vida",
    "Sigue tu pasión"
  ];

  const [indice, setIndice] = useState(0);

  function cambiarMensaje() {
    setIndice((indice + 1) % mensajes.length);
  }

  return (
    <section className="hero">
      <h1>{mensajes[indice]}</h1>
      <p>Juan Delgado - Deportes</p>
      <button onClick={cambiarMensaje}>Cambiar mensaje</button>
    </section>
  );
}

export default Hero;
