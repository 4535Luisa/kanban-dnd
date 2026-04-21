function Tarjeta({ id, texto, onDragStart }) {
  return (
    <div
      className="tarjeta"
      draggable
      onDragStart={(e) => onDragStart(e, id)}
    >
      {texto}
    </div>
  );
}

export default Tarjeta;