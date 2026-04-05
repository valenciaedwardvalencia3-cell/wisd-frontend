// Pantalla del carrito de compras
// Cumple RF.06

// Carrito funcional completo

// ================= IMPORTACIONES =================
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/Img/logo.png";

function Carrito() {

  const navigate = useNavigate();

  // Estado del carrito
  const [carrito, setCarrito] = useState([]);

  // ================= CARGAR CARRITO =================
  useEffect(() => {
    const datos = JSON.parse(localStorage.getItem("carrito")) || [];
    setCarrito(datos);
  }, []);

  // ================= GUARDAR EN LOCALSTORAGE =================
  const actualizarCarrito = (nuevoCarrito) => {
    setCarrito(nuevoCarrito);
    localStorage.setItem("carrito", JSON.stringify(nuevoCarrito));
  };

  // ================= FORMATO PRECIO =================
  const formatoPrecio = (numero) => {
    return numero.toLocaleString("es-CO");
  };

  // ================= AUMENTAR =================
  const aumentarCantidad = (index) => {
    const nuevoCarrito = [...carrito];
    nuevoCarrito[index].cantidad++;
    actualizarCarrito(nuevoCarrito);
  };

  // ================= DISMINUIR =================
  const restarCantidad = (index) => {
    const nuevoCarrito = [...carrito];

    if (nuevoCarrito[index].cantidad > 1) {
      nuevoCarrito[index].cantidad--;
    } else {
      nuevoCarrito.splice(index, 1);
    }

    actualizarCarrito(nuevoCarrito);
  };

  // ================= ELIMINAR =================
  const eliminarProducto = (index) => {
    const nuevoCarrito = [...carrito];
    nuevoCarrito.splice(index, 1);
    actualizarCarrito(nuevoCarrito);
  };

  // ================= TOTAL =================
  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  return (
    <>
      {/* ================= CONTENIDO ================= */}
      <main className="container mt-5">

        <h2 className="text-center mb-4">Carrito de Compras</h2>

        <div className="table-responsive">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>Acción</th>
              </tr>
            </thead>

            <tbody>

              {/* 🔥 SI ESTÁ VACÍO */}
              {carrito.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-4">
                    Tu carrito está vacío
                  </td>
                </tr>
              ) : (

                carrito.map((producto, index) => {

                  const subtotal = producto.precio * producto.cantidad;

                  return (
                    <tr key={index}>

                      {/* PRODUCTO */}
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img src={producto.imagen} width="60" alt="" />
                          {producto.nombre}
                        </div>
                      </td>

                      {/* PRECIO */}
                      <td>${formatoPrecio(producto.precio)}</td>

                      {/* CANTIDAD */}
                      <td>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => restarCantidad(index)}
                        >
                          -
                        </button>

                        <span className="mx-2">{producto.cantidad}</span>

                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => aumentarCantidad(index)}
                        >
                          +
                        </button>
                      </td>

                      {/* SUBTOTAL */}
                      <td>${formatoPrecio(subtotal)}</td>

                      {/* ELIMINAR */}
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => eliminarProducto(index)}
                        >
                          Eliminar
                        </button>
                      </td>

                    </tr>
                  );
                })
              )}

            </tbody>

          </table>
        </div>

        {/* ================= TOTAL ================= */}
        <div className="text-end">

          <h4>
            Total: ${formatoPrecio(total)}
          </h4>

          <button
            className="btn btn-dark mt-3"
            onClick={() => navigate("/pago")}
          >
            Continuar compra
          </button>

        </div>

      </main>

      <footer>© 2026 WISD - Original Wear</footer>
    </>
  );
}

export default Carrito;