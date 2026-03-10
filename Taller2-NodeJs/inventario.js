const productos = [
  { nombre: "Laptop", stockActual: 3, stockMinimo: 5, precio: 2000000 },
  { nombre: "Mouse", stockActual: 20, stockMinimo: 10, precio: 50000 }
]

function procesarInventario(productos) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (productos.length === 0) reject("No hay productos para procesar")

      const listaReposicion = []

      productos.forEach(producto => {
        if (producto.stockActual < producto.stockMinimo) {
          const cantidadReponer = producto.stockMinimo - producto.stockActual
          const costoReposicion = cantidadReponer * producto.precio

          listaReposicion.push({
            nombre: producto.nombre,
            stockActual: producto.stockActual,
            stockMinimo: producto.stockMinimo,
            cantidadReponer,
            costoReposicion: costoReposicion.toFixed(2)
          })
        }
      })

      const costoTotalReposicion = listaReposicion
        .reduce((suma, p) => suma + parseFloat(p.costoReposicion), 0)
        .toFixed(2)

      resolve({ listaReposicion, costoTotalReposicion })

    }, 1000)
  })
}

procesarInventario(productos)
  .then(reporte => {
    console.log("Lista de reposición:", reporte.listaReposicion)
    console.log("Costo total reposición:", reporte.costoTotalReposicion)
  })
  .catch(error => console.log("Error:", error))

  async function ejecutarInventario() {
  try {
    const reporte = await procesarInventario(productos)
    console.log("Lista de reposición:", reporte.listaReposicion)
    console.log("Costo total reposición:", reporte.costoTotalReposicion)
  } catch (error) {
    console.log("Error:", error)
  }
}

ejecutarInventario()