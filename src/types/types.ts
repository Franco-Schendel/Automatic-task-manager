import Tarea from "../models/tarea"

export interface typeListaTareas {
    tareas: Tarea[]
    agregarTarea: (tarea: Tarea) => void
    ordenarTareas: (criterio? : number) => void
}

export interface typeGestor {
    calendario : typeCalendario
    listaTareas : typeListaTareas
    organizarTareas: () => void
}

export interface typeCalendario {
    semana: string[][]
    horaInicio: number
    horaFinal: number
    agregarEvento: (titulo:string, dia:number, inicio:number, final:number) => void
    verCalendario: () => void
    hayVacio: (tamanio: number) => {dia: number, inicio: number}
}

export interface typeRepeticion {
    proxima : () => Date;
}