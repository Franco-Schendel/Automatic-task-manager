import type { typeGestor, typeListaTareas } from "../types/types";
import calendario from "./calendario";
const listaTareas : typeListaTareas = {
    tareas: [],

    agregarTarea: (tarea) => {
        listaTareas.tareas.push(tarea);
        listaTareas.ordenarTareas(); 
    },

    ordenarTareas: (criterio = -1) => {
        switch(criterio) {
            case 0:
                //POR FECHA DE ENTREGA
                break;
            case 1:
                //POR PRIORIDAD
                break;
            case 2:
                //POR DIFICULTAD
                break;
            default:
                listaTareas.tareas.sort((a, b) => b.calcularOrden() - a.calcularOrden());
                break;
        }
    }
}

export const gestorDeTareas : typeGestor = {
    calendario : calendario,
    listaTareas : listaTareas,
    organizarTareas: () => {
        const tareas = gestorDeTareas.listaTareas.tareas;
        for(let i = 0; i < tareas.length; i++) {
            const tarea = tareas[i]
            const dondeEncaja : {dia: number, inicio: number} = calendario.hayVacio(tareas[i].tiempoEstimado);
            console.log(`La tarea ${tarea.titulo} encaja en ${dondeEncaja}`);
            calendario.agregarEvento(tarea.titulo, dondeEncaja.dia, dondeEncaja.inicio, dondeEncaja.inicio + tarea.tiempoEstimado);
        }        
    }
}