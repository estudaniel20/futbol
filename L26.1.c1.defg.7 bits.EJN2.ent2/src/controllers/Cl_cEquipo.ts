import Cl_mEquipo from "../models/Cl_mEquipo.js";
import Cl_m from "../models/Cl_mEquipo.js";
import Cl_vEquipo from "../views-PlainHTML/Cl_vEquipo.js";
import Cl_cJuego from "./Cl_cJuego.js";

export default class Cl_cEquipo {
    private mEquipo: Cl_mEquipo;
    private vEquipo: Cl_vEquipo;

    constructor() {
        this.mEquipo = new Cl_mEquipo();
        this.vEquipo = new Cl_vEquipo();
        this.vEquipo.controlador = this;
    }

    agregarJuego(): void {
        this.vEquipo.ocultar();
        new Cl_cJuego(this);
    }

    procesarJuego(mJuego: any): void {
        if (mJuego) this.mEquipo.procesarJuego(mJuego);
        this.vEquipo.reportar(this.mEquipo.porcentajeGanados(),
        this.mEquipo.porcentajePerdidos(),
        this.mEquipo.obtenerTotalJuegos());

    const porcentajeGanados = this.mEquipo.porcentajeGanados();
    const porcentajePerdidos = this.mEquipo.porcentajePerdidos();
    const total = this.mEquipo.obtenerTotalJuegos();

    this.vEquipo.reportar(porcentajeGanados, porcentajePerdidos, total);
     
    this.vEquipo.mostrar();
    }
}