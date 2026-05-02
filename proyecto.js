const tareas = [
  { descripcion: "Hacer la tarea", tipo: "simple" },
  { descripcion: "Estudiar para examen", tipo: "importante" },
  { descripcion: "Entregar proyecto final", tipo: "critica" }
];

function ejecutarTarea(tarea, callback) {
    let tiempo = 0;

    if (tarea.tipo === "simple") {
        tiempo = 1000; // 1 segundo
    } else if (tarea.tipo === "importante") {
        tiempo = 2000; // 2 segundos
    } else if (tarea.tipo === "critica") {
        tiempo = 3000; // 3 segundos
    }

    setTimeout(() => {
        console.log("Tarea completada: " + tarea.descripcion);
        callback(); 
    }, tiempo);
};

function registroFinal() {
    console.log("Todas las tareas han sido completadas.");
}

let tareasCompletadas = 0;

tareas.forEach(tarea => {
    ejecutarTarea(tarea, () => {
        tareasCompletadas++;

        if (tareasCompletadas === tareas.length) {
            registroFinal();
        }
    });
});
