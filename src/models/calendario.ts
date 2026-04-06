import type { typeCalendario } from "../types/types";

const diasDeLaSemana = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];
const calendario : typeCalendario = {
    semana : Array.from({ length: 7 }, () => Array(24).fill("")),
    horaInicio : 8,
    horaFinal: 22,
    agregarEvento: (titulo, dia, inicio, final) => {
        if(inicio < 0 || final > 24){
            throw new Error("El evento se sale del rango del dia");
            return;
        }
        const calendarioDia = calendario.semana[dia];
        for(let i = inicio; i < final; i++) {
            calendarioDia[i] = titulo;
        }
        calendario.semana[dia] = calendarioDia;
        return;
    },

    verCalendario : () => {
        const tabla = calendario.semana.map((fila, indice) => [diasDeLaSemana[indice], ...fila]);
        console.table(tabla);
        return;
    },

    hayVacio: tamanio => {
        const semana = calendario.semana;
        for(let i = 0; i < 7; i++) {
            let espacio_vacio = 0;
            let indice_inicio = -1;
            for(let j = calendario.horaInicio; j < calendario.horaFinal; j++) {
                const espacio = semana[i][j];
                if(espacio == "") {
                    espacio_vacio++;
                    if(espacio_vacio == 1) indice_inicio = j;
                    if(espacio_vacio == tamanio) {console.log({dia: i, inicio: indice_inicio});return {dia: i, inicio: indice_inicio};}
                } else {
                    espacio_vacio = 0;
                }
            }
        }
        return {dia: -1, inicio: -1};
    }
}
calendario.agregarEvento("Comunicación de datos", 0, 10, 13);
calendario.agregarEvento("Economía", 0, 18, 23);
calendario.agregarEvento("Diseño de sistemas de información", 1, 8, 12);
calendario.agregarEvento("UX y acesibilidad", 2, 18, 23);
calendario.agregarEvento("Comunicación de datos", 3, 8, 13);
calendario.agregarEvento("Analisis numérico", 4, 7, 13);
calendario.agregarEvento("Fisica II", 4, 19, 23);
calendario.agregarEvento("Batallon", 5, 14, 22);

export default calendario;