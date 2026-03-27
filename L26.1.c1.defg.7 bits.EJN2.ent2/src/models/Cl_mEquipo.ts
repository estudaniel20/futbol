import Cl_mJuego from "./Cl_mJuego.js";
export default class Cl_mEquipo {
    private cntPartidos: number;
    private cntGanados: number;
    private cntPerdidos: number;
    constructor() {
        this.cntPartidos = 0;
        this.cntGanados = 0;
        this.cntPerdidos = 0;
    }
    procesarJuego(j: Cl_mJuego): void {
        this.cntPartidos++;
    if (Number(j.resultado) === 1) {
        this.cntGanados++;
    }
    this.cntPerdidos = this.cntPartidos - this.cntGanados;
    }
    porcentajeGanados(): number {
        return this.cntPartidos === 0 ? 0 : (this.cntGanados / this.cntPartidos) * 100;
    }
    porcentajePerdidos(): number {
        return this.cntPerdidos === 0 ? 0 : (this.cntPerdidos / this.cntPartidos) * 100;
    }
    obtenerTotalJuegos(): number {
        return this.cntPartidos;
    }
}