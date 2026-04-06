import type { typeRepeticion } from "../types/types";

export default class Tarea {
    titulo: string;
    completada : boolean;
    vencimiento : Date;
    prioridad : number;
    dificultad : number;
    repeticion : typeRepeticion;
    tiempoEstimado : number;
    
    constructor(titulo: string, vencimiento:Date, prioridad:number, repeticion:typeRepeticion, dificultad:number, tiempo: number) {
        this.titulo = titulo;
        this.completada = false;
        this.vencimiento = vencimiento;
        this.prioridad = prioridad;
        this.dificultad = dificultad;
        this.repeticion = repeticion;
        this.tiempoEstimado = tiempo;
    }

    marcarCompletada() {
        this.completada = !this.completada;
    }

    calcularOrden() {
        const hoy = new Date();
        const diferenciaMs = this.vencimiento.getTime() - hoy.getTime();

        const diasRestantes = Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24));

        return (2 / 3) * (1 / diasRestantes) + (1 / 3) * (this.prioridad / 3) ;
    }
}