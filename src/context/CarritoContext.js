// Contexto global para manejar el carrito
// Permite guardar productos y mantenerlos entre páginas

import { createContext, useState, useEffect } from "react";

// Creamos el contexto
export const CarritoContext = createContext();

// Provider que envuelve la app
export const CarritoProvider = ({ children }) => {

  // Estado del carrito
  const [carrito, setCarrito] = useState([]);

  // Cargar carrito desde localStorage al iniciar
  useEffect(() => {
    const data = localStorage.getItem("carrito");
    if (data) {
      setCarrito(JSON.parse(data));
    }
  }, []);

  // Guardar carrito cada vez que cambia
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  // Agregar producto
  const agregarProducto = (producto) => {

    const existe = carrito.find(p => p.id === producto.id);

    if (existe) {
      // Aumentar cantidad
      const nuevoCarrito = carrito.map(p =>
        p.id === producto.id
          ? { ...p, cantidad: p.cantidad + 1 }
          : p
      );
      setCarrito(nuevoCarrito);
    } else {
      // Agregar nuevo producto
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  // Eliminar producto
  const eliminarProducto = (id) => {
    setCarrito(carrito.filter(p => p.id !== id));
  };

  // Total del carrito
  const total = carrito.reduce(
    (acc, p) => acc + p.precio * p.cantidad,
    0
  );

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        total
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};