export default estrategiasRepeticion = {
    diaria: {
        proxima: () => {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            return tomorrow;
        }
    },
    semanal: {
        diasRepeticion: [],
        agregarDia: day => {
            this.diasRepeticion.push(day);
            this.diasRepeticion = this.diasRepeticion.sort();
        },
        quitarDia: day => {
            this.diasRepeticion = this.diasRepeticion.filter(item = item != day);
        }
    }
}