// ================= IMPORTACIONES =================
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Pago() {

  const navigate = useNavigate();

  // ================= ESTADO DEL FORMULARIO =================
  const [form, setForm] = useState({
    nombre: "",
    tarjeta: "",
    fecha: "",
    cvv: ""
  });

  // ================= TOTAL DEL CARRITO =================
  const [total, setTotal] = useState(0);

  // ================= CARGAR TOTAL =================
  useEffect(() => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const totalCalculado = carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );

    setTotal(totalCalculado);
  }, []);

  // ================= FORMATO PRECIO =================
  const formatoPrecio = (numero) => {
    return numero.toLocaleString("es-CO");
  };

  // ================= MANEJAR INPUTS =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ================= VALIDACIÓN SIMPLE =================
  const validar = () => {

    if (form.nombre.length < 3) {
      alert("Nombre inválido");
      return false;
    }

    if (form.tarjeta.length < 12) {
      alert("Número de tarjeta inválido");
      return false;
    }

    if (!form.fecha.includes("/")) {
      alert("Fecha inválida (MM/AA)");
      return false;
    }

    if (form.cvv.length < 3) {
      alert("CVV inválido");
      return false;
    }

    return true;
  };

  // ================= PROCESAR PAGO =================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validar()) return;

    // Simulación de pago exitoso
    alert("✅ Pago realizado con éxito");

    // Vaciar carrito
    localStorage.removeItem("carrito");

    // Redirigir a inicio
    navigate("/");
  };

  return (
    <>

      {/* ================= CONTENIDO ================= */}
      <main>

        <div className="pago-container">

          <h2>Pasarela de Pago</h2>

          {/* TOTAL */}
          <p style={{ textAlign: "center", marginBottom: "20px" }}>
            Total a pagar: <strong>${formatoPrecio(total)}</strong>
          </p>

          {/* FORMULARIO */}
          <form onSubmit={handleSubmit}>

            {/* Nombre */}
            <input
              type="text"
              placeholder="Nombre en la tarjeta"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              required
            />

            {/* Tarjeta */}
            <input
              type="text"
              placeholder="Número de tarjeta"
              name="tarjeta"
              value={form.tarjeta}
              onChange={handleChange}
              required
            />

            {/* Fecha */}
            <input
              type="text"
              placeholder="MM/AA"
              name="fecha"
              value={form.fecha}
              onChange={handleChange}
              required
            />

            {/* CVV */}
            <input
              type="text"
              placeholder="CVV"
              name="cvv"
              value={form.cvv}
              onChange={handleChange}
              required
            />

            {/* BOTÓN */}
            <button type="submit">
              Pagar
            </button>

          </form>

        </div>

      </main>

      {/* ================= FOOTER ================= */}
      <footer>
        © 2026 WISD - Original Wear
      </footer>

    </>
  );
}

export default Pago;