export default class Cl_vEquipo {
    vista;
    btnAgregar;
    lblPorcentajeGanados;
    lblPorcentajePerdidos;
    lblTotalJuegos;
    constructor() {
        this.vista = document.getElementById("mainView");
        this.btnAgregar = document.getElementById("btnAgregar");
        this.lblPorcentajeGanados = document.getElementById("lblPorcentaje");
        this.lblTotalJuegos = document.getElementById("lblTotalJuegos");
        this.lblPorcentajePerdidos = document.getElementById("lblPorcentajePerdidos");
    }
    mostrar() { if (this.vista)
        this.vista.style.display = "block"; }
    ocultar() { if (this.vista)
        this.vista.style.display = "none"; }
    reportar(porcentaje, total) {
        if (this.lblPorcentajeGanados)
            this.lblPorcentajeGanados.innerHTML = porcentajeGanados.toFixed(2);
        if (this.lblPorcentajePerdidos)
            this.lblPorcentajePerdidos.innerHTML = porcentajeGanados.toFixed(2);
        if (this.lblTotalJuegos)
            this.lblTotalJuegos.innerHTML = total.toString();
    }
    set controlador(c) {
        if (this.btnAgregar)
            this.btnAgregar.onclick = () => c.agregarJuego();
    }
}
