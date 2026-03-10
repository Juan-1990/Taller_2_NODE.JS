const ventas = [
  { vendedor: "Ana", monto: 500000 },
  { vendedor: "Luis", monto: 700000 },
  { vendedor: "Ana", monto: 300000 }
]

function procesarVentas(ventas) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (ventas.length === 0) reject("No hay ventas para procesar")

      const resumen = {}

      ventas.forEach(venta => {
        if (!resumen[venta.vendedor]) {
          resumen[venta.vendedor] = { totalVendido: 0, comision: 0 }
        }
        resumen[venta.vendedor].totalVendido += venta.monto
        resumen[venta.vendedor].comision = (resumen[venta.vendedor].totalVendido * 0.05).toFixed(2)
      })

      const vendedorTop = Object.keys(resumen).reduce((top, vendedor) =>
        resumen[vendedor].totalVendido > resumen[top].totalVendido ? vendedor : top
      )

      resolve({ resumen, vendedorTop })

    }, 1000)
  })
}

procesarVentas(ventas)
  .then(reporte => {
    console.log("Resumen vendedores:", reporte.resumen)
    console.log("Vendedor top:", reporte.vendedorTop)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarVentas() {
  try {
    const reporte = await procesarVentas(ventas)
    console.log("Resumen vendedores:", reporte.resumen)
    console.log("Vendedor top:", reporte.vendedorTop)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarVentas()