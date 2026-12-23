document.addEventListener("DOMContentLoaded", function () {
    const tblPagos = document.getElementById("pagos-table-body");
    const slcCliente = document.getElementById("cliente");

    slcCliente.addEventListener("change", function () {
        tblPagos.innerHTML = "";
        const selectedOption = this.options[this.selectedIndex];

        const cliente_id = selectedOption.value;


        $.ajax({
            url: `/factura/${cliente_id}/ppd`,
            type: "GET",
            headers: {
                "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
            },
        }).done(function (res) {
            res.forEach((factura) => {
                agregarFactura(factura);
            });
        });
    });

    function agregarFactura(factura) {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>
                ${factura.folio}
                <input type="hidden" name="factura[]" value="${factura.id}">
            </td>
            <td>$${factura.total}</td>
            <td>${factura.saldo_pendiente}</td>
            <td>${factura.saldo_pagado}</td>
            <td><input type="number" style="width:180px; margin:0px;"
            value="0" required min="0" step="any"
            class="form-control" id="pago${factura.id}" name="pago[]" ></td>
        `;

        tblPagos.appendChild(tr);

        // Recalcular al cambiar cantidad o descuento
        tr.querySelector('input[name="pago[]"]').addEventListener(
            "input",
            () => {
                calcularTotal();
            }
        );
    }
});

function calcularTotal() {
    var total = 0;
    document.getElementsByName("pago[]").forEach((element) => {
        total += parseFloat(document.getElementById(element.id).value);
    });

    const subtotal = total / 1.16;
    const iva = subtotal * 0.16;

    document.getElementById("subtotal").value = subtotal.toFixed(2);
    document.getElementById("iva").value = iva.toFixed(2);
    document.getElementById("total").value = total.toFixed(2);
}
