/* Procesar Facturas con IVA
Datos
const facturas = [   { id: 1, productos: [{ precio: 20000, cantidad: 2 }, { precio: 10000, cantidad: 1 }] },   { id: 2, productos: [] } ];
Requerimientos
1. Validar que tenga productos
2. Calcular subtotal
3. Calcular IVA (19%)
4. Calcular total
5. Generar:
   * facturasOK
   * facturasError
   * totalFacturado */

const facturas = [
  { id: 1, productos: [{ precio: 20000, cantidad: 2 }, { precio: 10000, cantidad: 1 }] },
  { id: 2, productos: [] }
]

function procesarFacturas(facturas) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (facturas.length === 0) reject("No hay facturas para procesar")

      const facturasOK = []
      const facturasError = []

      facturas.forEach(factura => {
        if (factura.productos.length === 0) {
          facturasError.push({ id: factura.id, error: "Factura sin productos" })
        } else {
          const subtotal = factura.productos
            .reduce((suma, p) => suma + p.precio * p.cantidad, 0)
          const iva = subtotal * 0.19
          const total = subtotal + iva

          facturasOK.push({
            id: factura.id,
            subtotal: subtotal.toFixed(2),
            iva: iva.toFixed(2),
            total: total.toFixed(2)
          })
        }
      })

      const totalFacturado = facturasOK
        .reduce((suma, f) => suma + parseFloat(f.total), 0)
        .toFixed(2)

      resolve({ facturasOK, facturasError, totalFacturado })

    }, 1000)
  })
}

procesarFacturas(facturas)
  .then(reporte => {
    console.log("Facturas OK:", reporte.facturasOK)
    console.log("Facturas con error:", reporte.facturasError)
    console.log("Total facturado:", reporte.totalFacturado)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarFacturas() {
  try {
    const reporte = await procesarFacturas(facturas)
    console.log("Facturas OK:", reporte.facturasOK)
    console.log("Facturas con error:", reporte.facturasError)
    console.log("Total facturado:", reporte.totalFacturado)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarFacturas()