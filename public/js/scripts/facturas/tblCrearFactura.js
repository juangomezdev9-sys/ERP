document.addEventListener("DOMContentLoaded", function () {
    const selectProductos = document.getElementById("productos");
    const productosTableBody = document.getElementById("productos-table-body");
    const subtotalInput = document.getElementById("subtotal");
    const ivaInput = document.getElementById("iva");
    const totalInput = document.getElementById("total");

    // Función para calcular total de una fila
    function calcularTotalFila(row) {
        const cantidad =
            parseFloat(row.querySelector('input[name="cantidad[]"]').value) ||
            0;
        const precio =
            parseFloat(
                row.querySelector('input[name="precio_unitario[]"]').value
            ) || 0;

        const totalAntesDescuento = cantidad * precio;
        const total = totalAntesDescuento;

        row.querySelector('input[name="total_producto[]"]').value =
            total.toFixed(2);
        return total;
    }

    // Calcular totales generales
    function calcularTotales() {
        let subtotal = 0;
        productosTableBody.querySelectorAll("tr").forEach((row) => {
            subtotal += calcularTotalFila(row);
        });
        const iva = subtotal * 0.16;
        const total = subtotal + iva;

        subtotalInput.value = subtotal.toFixed(2);
        ivaInput.value = iva.toFixed(2);
        totalInput.value = total.toFixed(2);
    }

    // Agrega una fila con los datos del producto
    function agregarFilaProducto(producto) {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>
                ${producto.nombre}
                <input type="hidden" name="producto[]" value="${producto.id}">
            </td>
            <td><input type="number" style="width:120px" class="form-control" name="cantidad[]" min="1" value="1" required></td>
            <td><textarea class="form-control" name="descripcion[]" required>${producto.descripcion}</textarea></td>
            <td><input type="number" style="width:180px" class="form-control" name="precio_unitario[]" step="0.01" value="${producto.precio}" required></td>
            <td><input type="text" style="width:180px" class="form-control" name="total_producto[]" readonly></td>
            <td><button type="button" class="btn btn-danger btn-sm btn-eliminar">Eliminar</button></td>
        `;

        productosTableBody.appendChild(tr);

        // Calcular y actualizar totales
        calcularTotalFila(tr);
        calcularTotales();

        // Recalcular al cambiar cantidad o descuento
        tr.querySelector('input[name="cantidad[]"]').addEventListener(
            "input",
            () => {
                calcularTotalFila(tr);
                calcularTotales();
            }
        );
        // Recalcular al cambiar cantidad o descuento
        tr.querySelector('input[name="precio_unitario[]"]').addEventListener(
            "input",
            () => {
                calcularTotalFila(tr);
                calcularTotales();
            }
        );

        // Botón eliminar
        tr.querySelector(".btn-eliminar").addEventListener("click", () => {
            tr.remove();
            calcularTotales();
        });
    }

    // Al seleccionar un producto
    selectProductos.addEventListener("change", function () {
        const selectedOption = this.options[this.selectedIndex];

        const prodId = selectedOption.value;

        if (!prodId) return;

        $.ajax({
            url: "/producto/" + prodId + "/details",
            type: "GET",
            headers: {
                "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
            },
        }).done(function (res) {
            const producto = {
                id: res.id,
                nombre: res.alias,
                precio: res.precio,
                descripcion: res.descripcion,
            };
            agregarFilaProducto(producto);
        });
        this.value = "";
    });
});
