import { useState } from 'react';
import Tarjeta from './Tarjeta';
import './Tablero.css';
import './Tarjeta.css';

const datosIniciales = {
  'Pendiente': [
    { id: '1', texto: '🔍 Investigar tecnologías' },
    { id: '2', texto: '📝 Redactar requisitos' },
    { id: '3', texto: '🎨 Diseñar mockups' },
  ],
  'En progreso': [
    { id: '4', texto: '⚙️ Desarrollar componente Login' },
    { id: '5', texto: '🔗 Conectar con la API' },
  ],
  'Hecho': [
    { id: '6', texto: '✅ Configurar proyecto React' },
    { id: '7', texto: '✅ Crear repositorio Git' },
  ],
};

function Tablero() {
  const [columnas, setColumnas] = useState(datosIniciales);
  const [tarjetaArrastrada, setTarjetaArrastrada] = useState(null);
  const [columnaOrigen, setColumnaOrigen] = useState(null);
  const [nuevaTarea, setNuevaTarea] = useState('');

  // Guarda qué tarjeta se está arrastrando y desde qué columna
  const handleDragStart = (e, id) => {
    setTarjetaArrastrada(id);
    // Buscamos en qué columna está esta tarjeta
    for (const col in columnas) {
      if (columnas[col].find(t => t.id === id)) {
        setColumnaOrigen(col);
        break;
      }
    }
  };

  // Permite que la columna acepte el drop
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Al soltar la tarjeta en una columna destino
  const handleDrop = (e, columnaDestino) => {
    e.preventDefault();
    if (!tarjetaArrastrada || columnaOrigen === columnaDestino) return;

    const tarjeta = columnas[columnaOrigen].find(t => t.id === tarjetaArrastrada);

    setColumnas(prev => ({
      ...prev,
      [columnaOrigen]: prev[columnaOrigen].filter(t => t.id !== tarjetaArrastrada),
      [columnaDestino]: [...prev[columnaDestino], tarjeta],
    }));

    setTarjetaArrastrada(null);
    setColumnaOrigen(null);
  };

  // Agregar nueva tarea a "Pendiente"
  const agregarTarea = () => {
    const texto = nuevaTarea.trim();
    if (!texto) return;
    const id = Date.now().toString();
    setColumnas(prev => ({
      ...prev,
      'Pendiente': [...prev['Pendiente'], { id, texto }],
    }));
    setNuevaTarea('');
  };

  // Eliminar tarjeta
  const eliminarTarjeta = (id) => {
    setColumnas(prev => {
      const nuevas = {};
      for (const col in prev) {
        nuevas[col] = prev[col].filter(t => t.id !== id);
      }
      return nuevas;
    });
  };

  return (
    <div>
      {/* Formulario para agregar tareas */}
      <div className="formulario-agregar">
        <input
          type="text"
          placeholder="Nueva tarea..."
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && agregarTarea()}
        />
        <button onClick={agregarTarea}>+ Agregar</button>
      </div>

      {/* Columnas del tablero */}
      <div className="tablero">
        {Object.keys(columnas).map((nombreCol) => (
          <div
            key={nombreCol}
            className="columna"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, nombreCol)}
          >
            <h2 className="columna-titulo">{nombreCol}</h2>
            <span className="columna-contador">{columnas[nombreCol].length}</span>

            {columnas[nombreCol].map((tarjeta) => (
              <div key={tarjeta.id} style={{ position: 'relative' }}>
                <Tarjeta
                  id={tarjeta.id}
                  texto={tarjeta.texto}
                  onDragStart={handleDragStart}
                />
                <button
                  className="btn-eliminar"
                  onClick={() => eliminarTarjeta(tarjeta.id)}
                  title="Eliminar tarea"
                >
                  ✕
                </button>
              </div>
            ))}

            {columnas[nombreCol].length === 0 && (
              <p className="columna-vacia">Arrastra tarjetas aquí</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tablero;