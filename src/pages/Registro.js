// Pantalla de registro de usuarios
// Cumple requisito RF.01
// Página de Registro 

// ================= IMPORTACIONES =================

// Hook para manejar estados
import { useState } from "react";

// Hook para navegación en React
import { useNavigate } from "react-router-dom";

// Importación del logo
import logo from "../assets/Img/logo.png";

function Registro() {

  // 🔥 Permite cambiar de página sin recargar
  const navigate = useNavigate();

  // ================= ESTADO DEL FORMULARIO =================
  const [form, setForm] = useState({
    nombre: "",
    usuario: "",
    correo: "",
    password: "",
    telefono: "",
    direccion: ""
  });

  // ================= MANEJO DE INPUTS =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ================= ENVÍO DEL FORMULARIO =================
  const handleSubmit = (e) => {
    e.preventDefault(); // ❌ evita recargar la página

    alert("Registro exitoso");

    // 🔥 Redirigir a LOGIN correctamente
    navigate("/login");
  };

  return (
    <>

      {/* ================= HEADER ================= */}
      <header>
        <div className="logo">
          <img src={logo} alt="Logo WISD" />
        </div>
      </header>

      {/* ================= FORMULARIO ================= */}
      <main className="crear cuenta-page container mt-5">

        <h2 className="text-center mb-4">Crear Cuenta</h2>

        <div className="row justify-content-center">
          <div className="col-md-7">

            {/* FORMULARIO */}
            <form onSubmit={handleSubmit}>

              <div className="row">

                {/* Nombre */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">Nombre completo</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ingrese su nombre"
                    name="nombre"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Usuario */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">Usuario</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Nombre de usuario"
                    name="usuario"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Correo */}
                <div className="col-12 mb-3">
                  <label className="form-label">Correo electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Ingrese su correo"
                    name="correo"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Contraseña */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Ingrese su contraseña"
                    name="password"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Teléfono */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">Teléfono</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Número de teléfono"
                    name="telefono"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Dirección */}
                <div className="col-12 mb-3">
                  <label className="form-label">Dirección</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ingrese su dirección"
                    name="direccion"
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              {/* BOTÓN REGISTRAR */}
              <div className="d-grid">
                <button className="btn-registrar">
                  Registrarse
                </button>
              </div>

            </form>

            {/* ================= REGISTRO SOCIAL ================= */}

            <p className="text-center mt-4">O registrarse con</p>

            <div className="d-grid gap-2">

              {/* Google */}
              <button className="btn-social google">
                <i className="fab fa-google"></i> Registrarse con Google
              </button>

              {/* Facebook */}
              <button className="btn-social facebook">
                <i className="fab fa-facebook"></i> Registrarse con Facebook
              </button>

            </div>

            {/* ================= LOGIN ================= */}
            <div className="text-center mt-4">
              <p>¿Ya tienes cuenta?</p>

              <span
                className="link"
                onClick={() => navigate("/login")}
              >
                Iniciar sesión
              </span>
            </div>

          </div>
        </div>

      </main>

      {/* ================= FOOTER ================= */}
      <footer className="text-center mt-5 p-4 bg-dark text-white">
        <p>© 2026 WISD - Original Wear</p>
      </footer>

    </>
  );
}

export default Registro;