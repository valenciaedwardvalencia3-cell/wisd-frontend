// Catálogo con carrito real

// ================= IMPORTACIONES =================
import logo from "../assets/Img/logo.png";

function Catalogo() {

  // ================= PRODUCTOS =================
  const productos = [
    {
      nombre: "Camiseta Urbana",
      precio: 50000,
      imagen: require("../assets/Img/producto1.png")
    },
    {
      nombre: "Chaqueta Street",
      precio: 70000,
      imagen: require("../assets/Img/producto2.png")
    },
    {
      nombre: "Gorra WISD",
      precio: 90000,
      imagen: require("../assets/Img/producto3.png")
    }
  ];

  // ================= AGREGAR AL CARRITO =================
  const agregarCarrito = (producto) => {

    // Obtener carrito actual
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Buscar si el producto ya existe
    const index = carrito.findIndex(p => p.nombre === producto.nombre);

    if (index !== -1) {
      carrito[index].cantidad++;
    } else {
      carrito.push({
        ...producto,
        cantidad: 1
      });
    }

    // Guardar en localStorage
    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito");
  };

  return (
    <>

      {/* ================= CATÁLOGO ================= */}
      <main>

        <section className="productos">

          <h2>Nuestros Productos</h2>

          <div className="cards">

            {productos.map((producto, index) => (
              <div className="card" key={index}>

                <img src={producto.imagen} alt={producto.nombre} />

                <h3>{producto.nombre}</h3>

                <p>${producto.precio.toLocaleString("es-CO")}</p>

                <button onClick={() => agregarCarrito(producto)}>
                  Agregar al carrito
                </button>

              </div>
            ))}

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}
      <footer>
        © 2026 WISD - Original Wear
      </footer>

    </>
  );
}

export default Catalogo;