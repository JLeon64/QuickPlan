import { useState, useEffect } from "react";
import eventos from "./data/eventos.json";
import EventList from "./components/EventList";

function App() {
  // --- ESTADOS ---
  const [listaEventos, setListaEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null);
  const [favoritos, setFavoritos] = useState([]);

  // --- LÓGICA DE FILTRADO ---
  const eventosFiltradros = listaEventos.filter((evento) => {
    const textoUsuario = busqueda.toLowerCase();

    const coincideTexto =
      evento.titulo.toLowerCase().includes(textoUsuario) ||
      evento.lugar.toLowerCase().includes(textoUsuario);

    const coincideCategoria =
      categoria === "Todas" || evento.categoria === categoria;

    return coincideTexto && coincideCategoria;
  });

  // --- LÓGICA DE FAVORITOS ---
  const agregarFavorito = (evento) => {
    const yaExiste = favoritos.some((fav) => fav.id === evento.id);
    if (!yaExiste) {
      setFavoritos([...favoritos, evento]);
    }
  };

  const quitarFavorito = (id) => {
    setFavoritos(favoritos.filter((fav) => fav.id !== id));
  };

  // --- LÓGICA DE CARGA ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setListaEventos(eventos);
      setCargando(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (cargando) {
    return (
      <div id="contCarga">
        <div id="carga"></div>
        <p>Cargando eventos...</p>
      </div>
    );
  }

  // --- COMPROBACION DE CONTENIDO ---
  if (listaEventos.length === 0) {
    return (
      <div id="sinEventos">
        <p>No hay nada que ver aqui...</p>
      </div>
    );
  }

  return (
    <div id="app">
      <h1>📅 Agenda de Eventos</h1>

      {/* --- BARRA DE BÚSQUEDA Y FILTROS --- */}
      <input
        type="text"
        placeholder="Buscar por Título o Lugar"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
        <option value="Todas">Todas</option>
        <option value="Charla">Charla</option>
        <option value="Taller">Taller</option>
        <option value="Torneo">Torneo</option>
        <option value="Excursión">Excursión</option>
      </select>

      <p>
        Mostrando {eventosFiltradros.length} de {listaEventos.length} Eventos.
      </p>

      {/* --- RENDERIZADO CONDICIONAL, LISTA O DETALLE --- */}
      {eventoSeleccionado ? (
        // VISTA DETALLE
        <div id="eventoDetalle">
          <h2>{eventoSeleccionado.titulo}</h2>
          <button
            onClick={() => agregarFavorito(eventoSeleccionado)}
            disabled={favoritos.some((fav) => fav.id === eventoSeleccionado.id)}
          >
            {favoritos.some((fav) => fav.id === eventoSeleccionado.id)
              ? "En Favoritos"
              : "Añadir a Favoritos"}
          </button>
          <p>
            <strong>Categoría: </strong>
            {eventoSeleccionado.categoria}
          </p>
          <p>
            <strong>Fecha: </strong>
            {eventoSeleccionado.fecha}
          </p>
          <p>
            <strong>Lugar: </strong>
            {eventoSeleccionado.lugar}
          </p>
          <p>{eventoSeleccionado.descripcion}</p>

          <button onClick={() => setEventoSeleccionado(null)}>Volver</button>
        </div>
      ) : (
        // VISTA LISTA
        <EventList
          eventos={eventosFiltradros}
          verDetalle={setEventoSeleccionado}
        />
      )}

      {favoritos.length > 0 && (
        <div id="favoritos">
          <h2>⭐ Favoritos</h2>

          <ul id="favLista">
            {favoritos.map((fav) => (
              <li key={fav.id} className="favItem">
                {fav.titulo}

                <button onClick={() => quitarFavorito(fav.id)}>Quitar</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
