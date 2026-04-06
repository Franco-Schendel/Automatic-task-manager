import { useEffect, useState } from "react";
import { gestorDeTareas } from "../models/gestorDeTareas";
import type { typeRepeticion } from "../types/types";
import Tarea from "../models/tarea";
import calendario from "../models/calendario";

export default function CrearTarea() {
    const [titulo, setTitulo] = useState("");
    const [vencimiento, setVencimiento] = useState("");
    const [prioridad, setPrioridad] = useState(0);
    const [dificultad, setDificultad] = useState(0);
    const [repeticion, setRepeticion] = useState<typeRepeticion>({proxima: () => new Date()});
    const [tiempoEstimado, setTiempoEstimado] = useState(0);

    useEffect(() => {
        calendario.verCalendario();
    }, [])

    const handleCrear = () => {
        if (!titulo || !vencimiento) return;

        const nuevaTarea = new Tarea(
            titulo,
            new Date(vencimiento),
            prioridad,
            repeticion,
            dificultad,
            tiempoEstimado
        );

        gestorDeTareas.listaTareas.agregarTarea(nuevaTarea);

        // reset básico
        setTitulo("");
        setVencimiento("");
        setPrioridad(0);
        setDificultad(0);
        setRepeticion({proxima: () => new Date()});
        setTiempoEstimado(0);
    };

    const handleOrdenar = () => {
        gestorDeTareas.organizarTareas();
        calendario.verCalendario();
    }

    return (
        <div>
            <h2>Crear tarea</h2>

            <input
                type="text"
                placeholder="Título"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
            />

            <input
                type="date"
                value={vencimiento}
                onChange={(e) => setVencimiento(e.target.value)}
            />

            <input
                type="number"
                min={0}
                max={3}
                placeholder="Prioridad (0-3)"
                value={prioridad}
                onChange={(e) => setPrioridad(Number(e.target.value))}
            />

            <input
                type="number"
                min={0}
                max={3}
                placeholder="Dificultad (0-3)"
                value={dificultad}
                onChange={(e) => setDificultad(Number(e.target.value))}
            />

            <select
                value={"repeticion"}
                onChange={(e) => setRepeticion({proxima: () => new Date()})}
            >
                <option value="ninguna">Ninguna</option>
                <option value="diaria">Diaria</option>
                <option value="semanal">Semanal</option>
            </select>

            <input
                type="number"
                placeholder="Tiempo estimado (horas)"
                value={tiempoEstimado}
                onChange={(e) => setTiempoEstimado(Number(e.target.value))}
            />

            <button onClick={handleCrear}>Crear</button>

            <br/>
            <br/>
            <br/>
            <br/>
            <button onClick={handleOrdenar}>Ordenar tareas</button>
        </div>
    );
}