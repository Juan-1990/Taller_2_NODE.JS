const carritos = [
  { cliente: "Ana", ciudad: "Medellín", productos: [{ precio: 50000, cantidad: 2 }] },
  { cliente: "Luis", ciudad: "Bogotá", productos: [] }
]

function procesarCarritos(carritos) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carritos.length === 0) reject("No hay carritos para procesar")

      const ventasOK = []
      const ventasError = []

      carritos.forEach(carrito => {
        if (carrito.productos.length === 0) {
          ventasError.push({ cliente: carrito.cliente, error: "Carrito sin productos" })
        } else {
          const subtotal = carrito.productos
            .reduce((suma, p) => suma + p.precio * p.cantidad, 0)

          const envio = carrito.ciudad === "Medellín" ? 10000 : 20000
          const descuento = subtotal > 100000 ? subtotal * 0.05 : 0
          const total = subtotal + envio - descuento

          ventasOK.push({
            cliente: carrito.cliente,
            ciudad: carrito.ciudad,
            subtotal: subtotal.toFixed(2),
            envio: envio.toFixed(2),
            descuento: descuento.toFixed(2),
            total: total.toFixed(2)
          })
        }
      })

      const totalVentas = ventasOK
        .reduce((suma, v) => suma + parseFloat(v.total), 0)
        .toFixed(2)

      resolve({ ventasOK, ventasError, totalVentas })

    }, 1000)
  })
}

procesarCarritos(carritos)
  .then(reporte => {
    console.log("Ventas OK:", reporte.ventasOK)
    console.log("Ventas con error:", reporte.ventasError)
    console.log("Total ventas:", reporte.totalVentas)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarCarritos() {
  try {
    const reporte = await procesarCarritos(carritos)
    console.log("Ventas OK:", reporte.ventasOK)
    console.log("Ventas con error:", reporte.ventasError)
    console.log("Total ventas:", reporte.totalVentas)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarCarritos()