"use client";

import { useMemo, useState } from "react";
import { ShoppingBag, MessageCircle, ArrowLeft, Plus, Minus } from "lucide-react";

export default function Page() {
  const whatsappConGluten = "541153172070";
  const whatsappSinGluten = "541128072763";

  const menuNormal = [
    { id: 1, nombre: "Prepizzas sin queso", precio: 3000, categoria: "Salado" },
    { id: 2, nombre: "Prepizzas con cebolla", precio: 3200, categoria: "Salado" },
    { id: 3, nombre: "Empanadas", precio: 1700, categoria: "Salado" },
    { id: 4, nombre: "1K Milanesa de pollo", precio: 13000, categoria: "Salado" },
    { id: 5, nombre: "1K Milanesa de carne", precio: 22000, categoria: "Salado" },
    { id: 6, nombre: "1/4 Scones de queso", precio: 5000, categoria: "Salado" },
    { id: 7, nombre: "1/4 Chipa", precio: 6500, categoria: "Salado" },
    { id: 8, nombre: "6 Alfajores", precio: 8000, categoria: "Dulce" },
  ];

  const menuSinGluten = [
    { id: 101, nombre: "Prepizza sin queso sin gluten", precio: 10000, categoria: "Salado" },
    { id: 102, nombre: "Prepizza con queso sin gluten", precio: 12500, categoria: "Salado" },
    { id: 103, nombre: "Prepizza individual sin gluten", precio: 6000, categoria: "Salado" },
    { id: 104, nombre: "Empanada de carne sin gluten", precio: 3500, categoria: "Salado" },
    { id: 105, nombre: "1K Milanesa de pollo sin gluten", precio: 15000, categoria: "Salado" },
    { id: 106, nombre: "1K Milanesa de carne sin gluten", precio: 23000, categoria: "Salado" },
    { id: 107, nombre: "1/4 Scones de queso sin gluten", precio: 7000, categoria: "Salado" },
    { id: 108, nombre: "1/4 Chipa sin gluten", precio: 7000, categoria: "Salado" },
    { id: 109, nombre: "Brownie sin gluten", precio: 7000, categoria: "Dulce" },
    { id: 1101, nombre: "Budin sin gluten", precio: 7000, categoria: "Dulce" },
    { id: 1102, nombre: "Cookie sin gluten", precio: 6000, categoria: "Dulce" },
  ];

  const [tipoPedido, setTipoPedido] = useState(null);
  const [carrito, setCarrito] = useState({});

  const productos =
    tipoPedido === "normal"
      ? menuNormal
      : tipoPedido === "singluten"
      ? menuSinGluten
      : [];

  const agregarCantidad = (producto) => {
    setCarrito((prev) => ({
      ...prev,
      [producto.id]: {
        ...producto,
        cantidad: (prev[producto.id]?.cantidad || 0) + 1,
      },
    }));
  };

  const quitarCantidad = (producto) => {
    setCarrito((prev) => {
      const cantidadActual = prev[producto.id]?.cantidad || 0;

      if (cantidadActual <= 1) {
        const nuevo = { ...prev };
        delete nuevo[producto.id];
        return nuevo;
      }

      return {
        ...prev,
        [producto.id]: {
          ...prev[producto.id],
          cantidad: cantidadActual - 1,
        },
      };
    });
  };

  const itemsSeleccionados = useMemo(() => Object.values(carrito), [carrito]);

  const total = useMemo(() => {
    return itemsSeleccionados.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  }, [itemsSeleccionados]);

  const mensajeWhatsapp = useMemo(() => {
    if (itemsSeleccionados.length === 0) {
      return "Hola! Quiero hacer un pedido.";
    }

    const encabezado =
      tipoPedido === "singluten"
        ? "Hola! Quiero hacer un pedido de Gluten Free Haedo:%0A"
        : "Hola! Quiero hacer un pedido de La Dama de las Delicias:%0A";

    const detalle = itemsSeleccionados
      .map((item, index) => `${index + 1}. ${item.nombre} x${item.cantidad}`)
      .join("%0A");

    const cierre = `%0A%0ATotal estimado: $${total.toLocaleString("es-AR")}`;

    return encabezado + detalle + cierre;
  }, [itemsSeleccionados, tipoPedido, total]);

  const telefonoDestino =
    tipoPedido === "singluten" ? whatsappSinGluten : whatsappConGluten;

  const linkWhatsapp = `https://api.whatsapp.com/send?phone=${telefonoDestino}&text=${mensajeWhatsapp}`;

  const volverAlInicio = () => {
    setTipoPedido(null);
    setCarrito({});
  };

  const tituloMarca =
    tipoPedido === "singluten" ? "Gluten Free Haedo" : "La Dama de las Delicias";

  const subtituloMarca =
    tipoPedido === "singluten" ? "Productos sin gluten" : "Productos con gluten";

  return (
    <div style={{ minHeight: "100vh", background: "#efeee7", color: "#4b2b2b" }}>
      <header
        style={{
          borderBottom: "1px solid #d9d4c8",
          background: "#efeee7",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "16px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                fontSize: 12,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "#a84a3a",
              }}
            >
              PEDIDOS ONLINE
            </p>
            <h1 style={{ margin: "6px 0 0 0", fontSize: 28 }}>
              {tipoPedido ? tituloMarca : "Tienda de pedidos"}
            </h1>
          </div>

          {tipoPedido && (
            <button
              onClick={volverAlInicio}
              style={{
                padding: "10px 16px",
                borderRadius: 999,
                border: "1px solid #d6cfc2",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <ArrowLeft size={16} />
              Volver
            </button>
          )}
        </div>
      </header>

      {!tipoPedido ? (
        <main style={{ maxWidth: 1200, margin: "0 auto", padding: "50px 20px" }}>
          <section style={{ textAlign: "center", marginBottom: 40 }}>
            <p
              style={{
                color: "#b8523f",
                textTransform: "uppercase",
                letterSpacing: 4,
                fontSize: 13,
              }}
            >
              Elegí una línea
            </p>
            <h2 style={{ fontSize: 48, margin: "10px 0" }}>Hacé tu pedido</h2>
            <p
              style={{
                maxWidth: 800,
                margin: "0 auto",
                color: "#6f5a55",
                fontSize: 18,
              }}
            >
              Entrá al menú que corresponda, seleccioná los productos, sumá cantidades
              y enviá el pedido listo por WhatsApp.
            </p>
          </section>

          <section
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            <button
              onClick={() => setTipoPedido("normal")}
              style={{
                borderRadius: 32,
                border: "1px solid #ddd7ca",
                background: "#fff",
                padding: 30,
                textAlign: "left",
              }}
            >
              <div
                style={{
                  width: "100%",
                  borderRadius: 24,
                  background: "#efeee7",
                  marginBottom: 24,
                  overflow: "hidden",
                }}
              >
                <img
                  src="/logo-dama.png"
                  alt="La Dama de las Delicias"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#fff2ef",
                  padding: "6px 12px",
                  borderRadius: 999,
                  fontSize: 12,
                  textTransform: "uppercase",
                  color: "#c63a2c",
                  marginBottom: 12,
                }}
              >
                <ShoppingBag size={14} />
                Con gluten
              </div>

              <h3
                style={{
                  fontSize: 34,
                  margin: "0 0 10px 0",
                  color: "#7d2018",
                }}
              >
                Quiero hacer un pedido
              </h3>

              <p style={{ color: "#6f5a55", margin: 0 }}>
                Ingresá a la línea tradicional de La Dama de las Delicias y elegí los
                productos que querés sumar al pedido.
              </p>
            </button>

            <button
              onClick={() => setTipoPedido("singluten")}
              style={{
                borderRadius: 32,
                border: "1px solid #ddd7ca",
                background: "#fff",
                padding: 30,
                textAlign: "left",
              }}
            >
              <div
                style={{
                  width: "100%",
                  borderRadius: 24,
                  background: "#efeee7",
                  marginBottom: 24,
                  overflow: "hidden",
                }}
              >
                <img
                  src="/logo-glutenfree.png"
                  alt="Gluten Free Haedo"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#fff2ef",
                  padding: "6px 12px",
                  borderRadius: 999,
                  fontSize: 12,
                  textTransform: "uppercase",
                  color: "#c63a2c",
                  marginBottom: 12,
                }}
              >
                <ShoppingBag size={14} />
                Sin gluten
              </div>

              <h3
                style={{
                  fontSize: 34,
                  margin: "0 0 10px 0",
                  color: "#7d2018",
                }}
              >
                Quiero hacer un pedido sin gluten
              </h3>

              <p style={{ color: "#6f5a55", margin: 0 }}>
                Entrá al menú de Gluten Free Haedo y generá tu pedido de forma simple,
                ordenada y rápida.
              </p>
            </button>
          </section>
        </main>
      ) : (
        <main
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "30px 20px",
            display: "grid",
            gridTemplateColumns: "1.6fr 0.9fr",
            gap: 24,
          }}
        >
          <section>
            <div
              style={{
                borderRadius: 30,
                border: "1px solid #ddd7ca",
                background: "#fff",
                padding: 24,
                marginBottom: 24,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  color: "#b8523f",
                }}
              >
                {subtituloMarca}
              </p>
              <h2
                style={{
                  margin: "10px 0 0 0",
                  fontSize: 40,
                  color: "#7d2018",
                }}
              >
                Seleccioná tus productos
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: 20,
              }}
            >
              {productos.map((producto) => {
                const cantidad = carrito[producto.id]?.cantidad || 0;

                return (
                  <div
                    key={producto.id}
                    style={{
                      borderRadius: 28,
                      border: "1px solid #ddd7ca",
                      background: "#fff",
                      padding: 20,
                    }}
                  >
                    <div style={{ marginBottom: 16 }}>
                      <span
                        style={{
                          display: "inline-block",
                          background: "#f7f3ea",
                          color: "#a05d4c",
                          fontSize: 12,
                          padding: "6px 12px",
                          borderRadius: 999,
                          marginBottom: 10,
                        }}
                      >
                        {producto.categoria}
                      </span>

                      <h3
                        style={{
                          margin: "0 0 8px 0",
                          fontSize: 28,
                          color: "#7d2018",
                        }}
                      >
                        {producto.nombre}
                      </h3>

                      <p
                        style={{
                          margin: 0,
                          fontWeight: "bold",
                          color: "#7d2018",
                        }}
                      >
                        ${producto.precio.toLocaleString("es-AR")}
                      </p>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        background: "#faf8f2",
                        padding: "12px 16px",
                        borderRadius: 20,
                      }}
                    >
                      <span style={{ color: "#6f5a55" }}>Cantidad</span>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <button
                          onClick={() => quitarCantidad(producto)}
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            border: "1px solid #d9d1c2",
                            background: "#fff",
                          }}
                        >
                          <Minus size={16} />
                        </button>

                        <span
                          style={{
                            minWidth: 28,
                            textAlign: "center",
                            fontSize: 18,
                            fontWeight: "bold",
                          }}
                        >
                          {cantidad}
                        </span>

                        <button
                          onClick={() => agregarCantidad(producto)}
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            border: "1px solid #d9d1c2",
                            background: "#fff",
                          }}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <aside>
            <div
              style={{
                borderRadius: 30,
                border: "1px solid #ddd7ca",
                background: "#fff",
                padding: 24,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 12,
                      letterSpacing: 3,
                      textTransform: "uppercase",
                      color: "#b8523f",
                    }}
                  >
                    Resumen
                  </p>
                  <h3
                    style={{
                      margin: "10px 0 0 0",
                      fontSize: 34,
                      color: "#7d2018",
                    }}
                  >
                    Tu pedido
                  </h3>
                </div>

                <div
                  style={{
                    background: "#fff2ef",
                    padding: 12,
                    borderRadius: "50%",
                    color: "#c63a2c",
                  }}
                >
                  <ShoppingBag size={20} />
                </div>
              </div>

              {itemsSeleccionados.length === 0 ? (
                <div
                  style={{
                    background: "#faf8f2",
                    borderRadius: 24,
                    padding: 20,
                    color: "#6f5a55",
                  }}
                >
                  Todavía no agregaste productos.
                </div>
              ) : (
                <div style={{ marginBottom: 20 }}>
                  {itemsSeleccionados.map((item, index) => (
                    <div
                      key={item.id}
                      style={{
                        background: "#faf8f2",
                        borderRadius: 22,
                        padding: 16,
                        marginBottom: 12,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 12,
                        }}
                      >
                        <div>
                          <p
                            style={{
                              margin: 0,
                              fontWeight: "bold",
                              color: "#7d2018",
                            }}
                          >
                            {index + 1}. {item.nombre}
                          </p>
                          <p
                            style={{
                              margin: "6px 0 0 0",
                              fontSize: 14,
                              color: "#6f5a55",
                            }}
                          >
                            Cantidad: {item.cantidad}
                          </p>
                        </div>

                        <p
                          style={{
                            margin: 0,
                            fontWeight: "bold",
                            color: "#7d2018",
                          }}
                        >
                          ${(item.precio * item.cantidad).toLocaleString("es-AR")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div
                style={{
                  marginBottom: 20,
                  borderRadius: 24,
                  border: "1px solid #eadfcd",
                  background: "#fffaf5",
                  padding: 16,
                  fontWeight: "bold",
                  color: "#7d2018",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>Total estimado</span>
                <span>${total.toLocaleString("es-AR")}</span>
              </div>

              <a
                href={linkWhatsapp}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  padding: "16px 20px",
                  borderRadius: 999,
                  background: itemsSeleccionados.length === 0 ? "#d8d8d2" : "#c9281d",
                  color: "#fff",
                  pointerEvents: itemsSeleccionados.length === 0 ? "none" : "auto",
                }}
              >
                <MessageCircle size={18} />
                Enviar pedido por WhatsApp
              </a>
            </div>
          </aside>
        </main>
      )}
    </div>
  );
}