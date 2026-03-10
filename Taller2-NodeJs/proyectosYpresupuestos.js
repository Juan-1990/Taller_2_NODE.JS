const proyectos = [
  { nombre: "Proyecto A", presupuesto: 10000000, gastos: [2000000, 3000000] },
  { nombre: "Proyecto B", presupuesto: 5000000, gastos: [4000000, 2000000] }
]

function procesarProyectos(proyectos) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (proyectos.length === 0) reject("No hay proyectos para procesar")

      const listaProcesada = []
      const proyectosEnRiesgo = []

      proyectos.forEach(proyecto => {
        const gastoTotal = proyecto.gastos
          .reduce((suma, gasto) => suma + gasto, 0)
        const porcentajeEjecucion = ((gastoTotal / proyecto.presupuesto) * 100).toFixed(2)
        const estado = gastoTotal > proyecto.presupuesto ? "Excedido" : "Dentro del presupuesto"

        const resultado = {
          nombre: proyecto.nombre,
          presupuesto: proyecto.presupuesto,
          gastoTotal: gastoTotal.toFixed(2),
          porcentajeEjecucion: `${porcentajeEjecucion}%`,
          estado
        }

        listaProcesada.push(resultado)

        if (estado === "Excedido") proyectosEnRiesgo.push(resultado)
      })

      const porcentajeEjecucionGeneral = (
        listaProcesada.reduce((suma, p) => suma + parseFloat(p.porcentajeEjecucion), 0) /
        listaProcesada.length
      ).toFixed(2)

      resolve({ listaProcesada, proyectosEnRiesgo, porcentajeEjecucionGeneral: `${porcentajeEjecucionGeneral}%` })

    }, 1000)
  })
}

procesarProyectos(proyectos)
  .then(reporte => {
    console.log("Lista procesada:", reporte.listaProcesada)
    console.log("Proyectos en riesgo:", reporte.proyectosEnRiesgo)
    console.log("Porcentaje ejecución general:", reporte.porcentajeEjecucionGeneral)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarProyectos() {
  try {
    const reporte = await procesarProyectos(proyectos)
    console.log("Lista procesada:", reporte.listaProcesada)
    console.log("Proyectos en riesgo:", reporte.proyectosEnRiesgo)
    console.log("Porcentaje ejecución general:", reporte.porcentajeEjecucionGeneral)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarProyectos()