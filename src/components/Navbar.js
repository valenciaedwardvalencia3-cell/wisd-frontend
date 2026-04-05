// Barra de navegación superior

// Importación correcta
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>

      {/* Página principal */}
      <Link to="/">Inicio</Link>

      {/* Carrito */}
      <Link to="/carrito">Carrito</Link>

      {/* Login */}
      <Link to="/login">Login</Link>

      {/* Registro */}
      <Link to="/registro">Registro</Link>

      {/* Catálogo */}
      <Link to="/catalogo">Catalogo</Link>

    </nav>
  );
}

export default Navbar;