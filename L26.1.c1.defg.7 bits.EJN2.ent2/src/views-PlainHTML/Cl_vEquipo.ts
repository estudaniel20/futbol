export default class Cl_vEquipo {
    private vista: HTMLElement | null;
    private btnAgregar: HTMLElement | null;
    private lblPorcentajeGanados: HTMLElement | null;
    private lblPorcentajePerdidos: HTMLElement | null;
    private lblTotalJuegos: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("mainView");
        this.btnAgregar = document.getElementById("btnAgregar");
        this.lblPorcentajeGanados = document.getElementById("lblPorcentajeGanados");
        this.lblPorcentajePerdidos = document.getElementById("lblPorcentajePerdidos");
        this.lblTotalJuegos = document.getElementById("lblTotalJuegos");
    }

    mostrar(): void {
        if (this.vista) this.vista.style.display = "block";
    }

    ocultar(): void {
        if (this.vista) this.vista.style.display = "none";
    }

    reportar(porcentajeGanados: number, porcentajePerdidos: number, total: number): void {
        if (this.lblPorcentajeGanados) this.lblPorcentajeGanados.innerHTML = porcentajeGanados.toFixed(2);
        if (this.lblPorcentajePerdidos)this.lblPorcentajePerdidos.innerHTML = porcentajePerdidos.toFixed(2);
        if (this.lblTotalJuegos) this.lblTotalJuegos.innerHTML = total.toString();
    }

    set controlador(c: any) {
        if (this.btnAgregar) this.btnAgregar.onclick = () => c.agregarJuego();
    }
}