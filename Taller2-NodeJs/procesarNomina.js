const empleados = [
  { id: 1, nombre: "Ana", salarioBase: 2000000, horasExtra: 10 },
  { id: 2, nombre: "Luis", salarioBase: 1800000, horasExtra: 5 },
  { id: 3, nombre: "Carlos", salarioBase: 0, horasExtra: 8 }
]

function procesarNomina(empleados) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (empleados.length === 0) reject("No hay empleados para procesar")

      const empleadosProcesados = []
      const empleadosError = []

      empleados.forEach(empleado => {
        if (empleado.salarioBase <= 0) {
          empleadosError.push({ id: empleado.id, nombre: empleado.nombre, error: "Salario base inválido" })
        } else {
          const valorHora = empleado.salarioBase / 240
          const pagoHorasExtra = valorHora * 1.5 * empleado.horasExtra
          const salarioBruto = empleado.salarioBase + pagoHorasExtra
          const descuentoSalud = salarioBruto * 0.04
          const salarioNeto = salarioBruto - descuentoSalud

          empleadosProcesados.push({
            id: empleado.id,
            nombre: empleado.nombre,
            valorHora: valorHora.toFixed(2),
            pagoHorasExtra: pagoHorasExtra.toFixed(2),
            salarioBruto: salarioBruto.toFixed(2),
            descuentoSalud: descuentoSalud.toFixed(2),
            salarioNeto: salarioNeto.toFixed(2)
          })
        }
      })

      const totalNomina = empleadosProcesados
        .reduce((suma, e) => suma + parseFloat(e.salarioNeto), 0)
        .toFixed(2)

      resolve({ empleadosProcesados, empleadosError, totalNomina })

    }, 1000)
  })
}

procesarNomina(empleados)
  .then(reporte => {
    console.log("Empleados procesados:", reporte.empleadosProcesados)
    console.log("Empleados con error:", reporte.empleadosError)
    console.log("Total nómina:", reporte.totalNomina)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarNomina() {
  try {
    const reporte = await procesarNomina(empleados)
    console.log("Empleados procesados:", reporte.empleadosProcesados)
    console.log("Empleados con error:", reporte.empleadosError)
    console.log("Total nómina:", reporte.totalNomina)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarNomina()