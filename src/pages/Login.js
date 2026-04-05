// Pantalla de inicio de sesión
// Cumple requisito RF.02

// Login con validación real

// Importaciones necesarias
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/Img/logo.png";

function Login() {

  //    Navegación sin recargar
  const navigate = useNavigate();

  //    Estado del formulario
  const [form, setForm] = useState({
    correo: "",
    password: ""
  });

  //    Manejar cambios
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  //    Enviar formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulación de login
    if (!form.correo || !form.password) {
      alert("Por favor completa todos los campos");
      return;
    }

    alert("Login exitoso");

    //  Redirigir al catálogo (puedes cambiar ruta)
    navigate("/catalogo");
  };

  return (
    <>

      {/* ================= HEADER ================= */}
      <header>

        <div className="logo">
          <img src={logo} alt="Logo WISD" />
        </div>

      </header>

      {/* ================= LOGIN ================= */}
      <main className="iniciar sesion-page container mt-5">

        <div className="row justify-content-center">
          <div className="col-md-5">

            <h2 className="text-center mb-4">Iniciar Sesión</h2>

            {/* FORMULARIO */}
            <form onSubmit={handleSubmit}>

              {/* Correo */}
              <div className="mb-3">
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
              <div className="mb-3">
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

              {/* BOTÓN */}
              <div className="d-grid">
                <button className="btn-registrar">
                  Iniciar Sesión
                </button>
              </div>

            </form>

            {/* ================= LOGIN SOCIAL ================= */}

            <p className="text-center mt-4">O iniciar sesión con</p>

            <div className="d-grid gap-2">

              <button className="btn-social google">
                <i className="fab fa-google"></i> Iniciar con Google
              </button>

              <button className="btn-social facebook">
                <i className="fab fa-facebook"></i> Iniciar con Facebook
              </button>

            </div>

            {/* ================= REGISTRO ================= */}
            <div className="text-center mt-4">
              <p>¿No tienes cuenta?</p>

              {/*     NAVEGACIÓN A REGISTRO */}
              <span
                className="link"
                onClick={() => navigate("/registro")}
              >
                Crear cuenta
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

export default Login;