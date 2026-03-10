/* EJERCICIO 3 – Sistema de Calificaciones
Datos
const estudiantes = [
  { nombre: "Ana", notas: [4.0, 3.5, 5.0] },
  { nombre: "Luis", notas: [] }
];
Requerimientos
1.	Validar que tenga notas
2.	Calcular promedio
3.	Determinar aprobado si promedio >= 3
4.	Generar:
o	listaProcesada
o	totalAprobados
o	totalReprobados
 */

const estudiantes = [
  { nombre: "Ana", notas: [4.0, 3.5, 5.0] },
  { nombre: "Luis", notas: [] }
]

function procesarCalificaciones(estudiantes) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (estudiantes.length === 0) reject("No hay estudiantes para procesar")

      const listaProcesada = []
      let totalAprobados = 0
      let totalReprobados = 0

      estudiantes.forEach(estudiante => {
        if (estudiante.notas.length === 0) {
          listaProcesada.push({
            nombre: estudiante.nombre,
            promedio: 0,
            estado: "Sin notas",
            error: "No tiene notas registradas"
          })
          totalReprobados++
        } else {
          const promedio = estudiante.notas
            .reduce((suma, nota) => suma + nota, 0) / estudiante.notas.length

          const estado = promedio >= 3 ? "Aprobado" : "Reprobado"

          if (estado === "Aprobado") totalAprobados++
          else totalReprobados++

          listaProcesada.push({
            nombre: estudiante.nombre,
            promedio: promedio.toFixed(2),
            estado
          })
        }
      })

      resolve({ listaProcesada, totalAprobados, totalReprobados })

    }, 1000)
  })
}

procesarCalificaciones(estudiantes)
  .then(reporte => {
    console.log("Lista procesada:", reporte.listaProcesada)
    console.log("Total aprobados:", reporte.totalAprobados)
    console.log("Total reprobados:", reporte.totalReprobados)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarCalificaciones() {
  try {
    const reporte = await procesarCalificaciones(estudiantes)
    console.log("Lista procesada:", reporte.listaProcesada)
    console.log("Total aprobados:", reporte.totalAprobados)
    console.log("Total reprobados:", reporte.totalReprobados)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarCalificaciones()