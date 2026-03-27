export default class Cl_mEquipo {
    constructor() {
        this.cntPartidos = 0;
        this.cntGanados = 0;
    }

    procesarJuego(j) {
        this.cntPartidos++;
        if (Number(j.resultado) === 1) {
            this.cntGanados++;
        }
    }

    porcentajeGanados() {
        if (this.cntPartidos === 0) return 0;
        return (this.cntGanados / this.cntPartidos) * 100;
    }

    porcentajePerdidos() {
        if (this.cntPartidos === 0) return 0;
        let perdidos = this.cntPartidos - this.cntGanados;
        return (perdidos / this.cntPartidos) * 100;
    }

    obtenerTotalJuegos() {
        return this.cntPartidos;
    }
}