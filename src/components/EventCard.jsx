function EventCard({ evento, verDetalle }) {
  return (
    <div className="eventCard">
      <h3>{evento.titulo}</h3>
      <p>{evento.categoria}</p>
      <p>{evento.fecha}</p>
      <p>{evento.lugar}</p>

      <button onClick={() => verDetalle(evento)}>
        Ver Detalles 
      </button>
    </div>
  );
}

export default EventCard;
