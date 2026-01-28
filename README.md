# 📅 Agenda de Eventos – React

Proyecto desarrollado como primera toma de contacto con **React** usando **Vite**. La aplicación permite visualizar una agenda de eventos, filtrarlos por texto y categoría, ver el detalle de cada evento y marcar eventos como favoritos.

---

## 🚀 Tecnologías usadas

- ⚛️ **React** (Hooks: `useState`)
- ⚡ **Vite**
- 📄 **JSON** como fuente de datos
- 🎨 **CSS** puro (sin frameworks)

---

## ✨ Funcionalidades

- 📋 Listado de eventos
- 🔍 Búsqueda por **título** o **lugar**
- 🏷️ Filtro por **categoría**
- 👁️ Vista de **detalle del evento**
- ⭐ Sistema de **favoritos** (sin duplicados)
- 📊 Contador de eventos mostrados
- ⚠️ Mensaje cuando no hay eventos disponibles

---

## 🧠 Estructura del proyecto

```
src/
├── components/
│   ├── EventList.jsx
│   └── EventCard.jsx
├── data/
│   └── eventos.json
├── App.jsx
├── main.jsx
└── index.css
```

---

## ▶️ Cómo ejecutar el proyecto

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar servidor de desarrollo:

```bash
npm run dev
```

3. Abrir en el navegador:

```
http://localhost:5173
```

---

## 🧪 Ejemplos de uso

- Escribe texto en el buscador para filtrar por título o lugar
- Selecciona una categoría para refinar resultados
- Haz clic en un evento para ver su detalle
- Añade o quita eventos de favoritos

---

## 📌 Posibles mejoras futuras

- Persistir favoritos en `localStorage`
- Añadir animaciones
- Diseño responsive avanzado
- Backend real (API)

---

## 👨‍💻 Autor

Proyecto realizado como práctica de aprendizaje en React.

---


