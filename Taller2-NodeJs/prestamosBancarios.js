const prestamos = [
  { cliente: "Ana", monto: 10000000, tasa: 0.02, plazo: 12 },
  { cliente: "Luis", monto: 0, tasa: 0.03, plazo: 24 }
]

function procesarPrestamos(prestamos) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (prestamos.length === 0) reject("No hay préstamos para procesar")

      const prestamosOK = []
      const prestamosError = []

      prestamos.forEach(prestamo => {
        if (prestamo.monto <= 0) {
          prestamosError.push({ cliente: prestamo.cliente, error: "Monto inválido" })
        } else {
          const interes = prestamo.monto * prestamo.tasa * prestamo.plazo
          const totalPagar = prestamo.monto + interes
          const cuotaMensual = totalPagar / prestamo.plazo

          prestamosOK.push({
            cliente: prestamo.cliente,
            monto: prestamo.monto.toFixed(2),
            interes: interes.toFixed(2),
            totalPagar: totalPagar.toFixed(2),
            cuotaMensual: cuotaMensual.toFixed(2)
          })
        }
      })

      const totalPrestado = prestamosOK
        .reduce((suma, p) => suma + parseFloat(p.monto), 0)
        .toFixed(2)

      resolve({ prestamosOK, prestamosError, totalPrestado })

    }, 1000)
  })
}

procesarPrestamos(prestamos)
  .then(reporte => {
    console.log("Préstamos OK:", reporte.prestamosOK)
    console.log("Préstamos con error:", reporte.prestamosError)
    console.log("Total prestado:", reporte.totalPrestado)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarPrestamos() {
  try {
    const reporte = await procesarPrestamos(prestamos)
    console.log("Préstamos OK:", reporte.prestamosOK)
    console.log("Préstamos con error:", reporte.prestamosError)
    console.log("Total prestado:", reporte.totalPrestado)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarPrestamos()