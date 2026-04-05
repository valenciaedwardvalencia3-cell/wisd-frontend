import logo from "../assets/Img/logo.png";
import { useNavigate } from "react-router-dom";

function Inicio() {

  const navigate = useNavigate();

  return (
    <>
      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>

      {/* Texto */}
      <div className="inicio">
        <h1>Bienvenido a WISD</h1>
        <p>Descubre ropa y accesorios con estilo urbano y auténtico.</p>

        <button className="btn-wisd" onClick={() => navigate("/catalogo")}>
          Ver Catálogo
        </button>

        <button className="btn-wisd" onClick={() => navigate("/registro")}>
          Crear Cuenta
        </button>
      </div>

      <footer>© 2026 WISD - Original Wear</footer>
    </>
  );
}

export default Inicio;