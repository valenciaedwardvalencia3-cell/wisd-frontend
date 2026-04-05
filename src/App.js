// Maneja la navegación entre páginas (rutas)

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Catalogo from "./pages/Catalogo";
import Carrito from "./pages/Carrito";
import Pago from "./pages/Pago";
import Inicio from "./pages/Inicio";

import Navbar from "./components/Navbar";

function AppContent() {

  const location = useLocation();

  return (
    <>
      {/* Mostrar Navbar en TODAS excepto Inicio */}
      {location.pathname !== "/" && <Navbar />}

      <Routes>
        {/* Página principal */}
        <Route path="/" element={<Inicio />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Registro */}
        <Route path="/registro" element={<Registro />} />

        {/* Catálogo */}
        <Route path="/catalogo" element={<Catalogo />} />

        {/* Carrito */}
        <Route path="/carrito" element={<Carrito />} />

        {/* Pago */}
        <Route path="/pago" element={<Pago />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;