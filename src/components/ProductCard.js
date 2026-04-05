// Tarjeta de producto reutilizable

function ProductCard({ producto, agregarCarrito }) {
  return (
    <div className="card">

      {/* Imagen */}
      <img src={producto.img} width="150" alt="producto" />

      {/* Nombre */}
      <h3>{producto.nombre}</h3>

      {/* Precio */}
      <p>${producto.precio}</p>

      {/* Botón */}
      <button onClick={() => agregarCarrito(producto)}>
        Agregar al carrito
      </button>

    </div>
  );
}

export default ProductCard;