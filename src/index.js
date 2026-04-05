// Punto de entrada de la aplicación
// Aquí se renderiza React en el navegador

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css"; 
import "./styles.css"; 

// Importamos el proveedor del carrito
import { CarritoProvider } from "./context/CarritoContext";

// Creamos raíz de React
const root = ReactDOM.createRoot(document.getElementById("root"));

// Renderizamos la app dentro del Provider
root.render(
  <CarritoProvider>
    <App />
  </CarritoProvider>
);