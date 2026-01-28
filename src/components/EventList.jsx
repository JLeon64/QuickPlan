import EventCard from "./EventCard";

function EventList({ eventos, verDetalle }) {
  return (
    <div>
      {eventos.map((evento) => (
        <EventCard 
          key={evento.id}
          evento={evento}
          verDetalle={verDetalle}
        />
      ))}
    </div>
  );
}

export default EventList;
