const reservas = [
  { cliente: "Ana", noches: 6, precioNoche: 100000 },
  { cliente: "Luis", noches: 2, precioNoche: 120000 }
]

function procesarReservas(reservas) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (reservas.length === 0) reject("No hay reservas para procesar")

      const reservasProcesadas = []

      reservas.forEach(reserva => {
        if (reserva.noches <= 0) {
          reservasProcesadas.push({ cliente: reserva.cliente, error: "Noches inválidas" })
        } else {
          const subtotal = reserva.noches * reserva.precioNoche
          const impuesto = subtotal * 0.10
          const descuento = reserva.noches > 5 ? subtotal * 0.15 : 0
          const total = subtotal + impuesto - descuento

          reservasProcesadas.push({
            cliente: reserva.cliente,
            noches: reserva.noches,
            subtotal: subtotal.toFixed(2),
            impuesto: impuesto.toFixed(2),
            descuento: descuento.toFixed(2),
            total: total.toFixed(2)
          })
        }
      })

      const ingresosTotales = reservasProcesadas
        .filter(r => !r.error)
        .reduce((suma, r) => suma + parseFloat(r.total), 0)
        .toFixed(2)

      resolve({ reservasProcesadas, ingresosTotales })

    }, 1000)
  })
}

procesarReservas(reservas)
  .then(reporte => {
    console.log("Reservas procesadas:", reporte.reservasProcesadas)
    console.log("Ingresos totales:", reporte.ingresosTotales)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarReservas() {
  try {
    const reporte = await procesarReservas(reservas)
    console.log("Reservas procesadas:", reporte.reservasProcesadas)
    console.log("Ingresos totales:", reporte.ingresosTotales)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarReservas()