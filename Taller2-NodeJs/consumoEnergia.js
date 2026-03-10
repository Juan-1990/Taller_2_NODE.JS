const usuarios = [
  { nombre: "Ana", consumo: 120, tarifa: 500 },
  { nombre: "Luis", consumo: 200, tarifa: 500 }
]

function procesarConsumo(usuarios) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (usuarios.length === 0) reject("No hay usuarios para procesar")

      const listaFacturas = []

      usuarios.forEach(usuario => {
        if (usuario.consumo <= 0) {
          listaFacturas.push({ nombre: usuario.nombre, error: "Consumo inválido" })
        } else {
          const costo = usuario.consumo * usuario.tarifa
          const subsidio = usuario.consumo < 150 ? costo * 0.10 : 0
          const totalPagar = costo - subsidio

          listaFacturas.push({
            nombre: usuario.nombre,
            consumo: usuario.consumo,
            costo: costo.toFixed(2),
            subsidio: subsidio.toFixed(2),
            totalPagar: totalPagar.toFixed(2)
          })
        }
      })

      const totalRecaudado = listaFacturas
        .filter(f => !f.error)
        .reduce((suma, f) => suma + parseFloat(f.totalPagar), 0)
        .toFixed(2)

      resolve({ listaFacturas, totalRecaudado })

    }, 1000)
  })
}

procesarConsumo(usuarios)
  .then(reporte => {
    console.log("Lista facturas:", reporte.listaFacturas)
    console.log("Total recaudado:", reporte.totalRecaudado)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarConsumo() {
  try {
    const reporte = await procesarConsumo(usuarios)
    console.log("Lista facturas:", reporte.listaFacturas)
    console.log("Total recaudado:", reporte.totalRecaudado)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarConsumo()