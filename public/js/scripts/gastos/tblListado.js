var tblGatos;
$(function () {
    tblGatos = $("#gasto-table").DataTable({
        scrollX: true,
        autoWidth: false,
        ajax: {
            url: "/gastosData",
            type: "GET",
            data: {},
            dataSrc: "",
        },
        columns: [
            { data: "id" },
            { data: "categoria" },
            { data: "cantidad" },
            { data: "proveedor" },
            { data: { fecha_limite: "fecha_limite", pagado: "pagado" } },
            { data: "created_at" },
            { data: "id" },
        ],
        columnDefs: [
            {
                targets: [0],
                render: function (data, type, row, index) {
                    return index.row + 1;
                },
            },
            {
                targets: [4],
                render: function (data) {
                    if (!data.pagado) {
                        // Convertimos la cadena de fecha límite a objeto Date
                        const fechaLimite = new Date(data.fecha_limite);

                        // Obtenemos la fecha actual (sin horas)
                        const hoy = new Date();
                        hoy.setHours(0, 0, 0, 0);

                        // Calculamos la diferencia en milisegundos
                        const diferenciaMs = fechaLimite - hoy;

                        // Convertimos milisegundos a días
                        const diasRestantes = Math.ceil(
                            diferenciaMs / (1000 * 60 * 60 * 24)
                        );

                        return "Días restantes " + diasRestantes;
                    }
                    return '<span class="badge rounded-pill bg-success"> Saldo pagado</span>';
                },
            },
            {
                targets: [5],
                class: "text-center",
                render: function (data, type, row, index) {
                    if (type === "display") {
                        return moment(data).format("HH:mm DD-MM-YYYY"); // Formato de fecha y hora
                    }
                    return data;
                },
            },
            {
                targets: [-1],
                class: "text-center",
                render: function (data) {
                    var buttons = "";
                    if (phistorial) {
                        buttons +=
                            '<a class="btn btn-sm btn-icon btn-primary" data-bs-toggle="tooltip" ' +
                            'data-bs-placement="top" title="Historial de Cambios" ' +
                            'href="logs/' +
                            data +
                            '/gastos">' +
                            '<svg width="20" viewBox="0 0 24 24" fill="none"' +
                            'xmlns="http://www.w3.org/2000/svg">' +
                            '<path fill-rule="evenodd" clip-rule="evenodd"' +
                            'd="M16.334 2.75H7.665C4.644 2.75 2.75 4.889 2.75 7.916V16.084C2.75 19.111 4.635 21.25 7.665 21.25H16.333C19.364 21.25 21.25 19.111 21.25 16.084V7.916C21.25 4.889 19.364 2.75 16.334 2.75Z"' +
                            'stroke="currentColor" stroke-width="1.5" stroke-linecap="round"' +
                            'stroke-linejoin="round"></path>' +
                            '<path d="M11.9946 16V12" stroke="currentColor" stroke-width="1.5"' +
                            'stroke-linecap="round" stroke-linejoin="round"></path>' +
                            '<path d="M11.9896 8.2041H11.9996" stroke="currentColor" stroke-width="2"' +
                            'stroke-linecap="round" stroke-linejoin="round"></path>' +
                            "</svg>" +
                            "</a>";
                    }
                    if (pmostrar) {
                        buttons +=
                            '<a class="btn btn-sm btn-icon btn-info" data-bs-toggle="tooltip"' +
                            'data-bs-placement="top" title="Ver"' +
                            'href="/gasto/' +
                            data +
                            '">' +
                            '<span class="btn-inner">' +
                            '<svg width="20" viewBox="0 0 24 24" fill="none"' +
                            'xmlns="http://www.w3.org/2000/svg">' +
                            '<path d="M10.5 3C6.36 3 3 6.36 3 10.5C3 14.64 6.36 18 10.5 18C12.7 18 14.7 17.13 16.1 15.2L20.7 19.8L19.8 20.7L15.2 16.1C17.13 14.7 18 12.7 18 10.5C18 6.36 14.64 3 10.5 3ZM10.5 15C7.42 15 5 12.58 5 10.5C5 8.42 7.42 6 10.5 6C13.58 6 16 8.42 16 10.5C16 12.58 13.58 15 10.5 15Z" ' +
                            'fill="currentColor" />' +
                            "</svg>" +
                            "</span>" +
                            "</span>" +
                            "</a>";
                    }
                    if (peditar) {
                        buttons +=
                            '<a class="btn btn-sm btn-icon btn-warning" data-bs-toggle="tooltip"' +
                            'data-bs-placement="top" title="Editar"' +
                            'href="/gasto/' +
                            data +
                            '/edit">' +
                            '<span class="btn-inner">' +
                            '<svg width="20" viewBox="0 0 24 24" fill="none"' +
                            'xmlns="http://www.w3.org/2000/svg">' +
                            "<path " +
                            'd="M11.4925 2.78906H7.75349C4.67849 2.78906 2.75049 4.96606 2.75049 8.04806V16.3621C2.75049 19.4441 4.66949 21.6211 7.75349 21.6211H16.5775C19.6625 21.6211 21.5815 19.4441 21.5815 16.3621V12.3341"' +
                            'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" ' +
                            'stroke-linejoin="round"></path> ' +
                            '<path fill-rule="evenodd" clip-rule="evenodd" ' +
                            'd="M8.82812 10.921L16.3011 3.44799C17.2321 2.51799 18.7411 2.51799 19.6721 3.44799L20.8891 4.66499C21.8201 5.59599 21.8201 7.10599 20.8891 8.03599L13.3801 15.545C12.9731 15.952 12.4211 16.181 11.8451 16.181H8.09912L8.19312 12.401C8.20712 11.845 8.43412 11.315 8.82812 10.921Z" ' +
                            'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" ' +
                            'stroke-linejoin="round"></path> ' +
                            '<path d="M15.1655 4.60254L19.7315 9.16854" stroke="currentColor" ' +
                            'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"> ' +
                            "</path> " +
                            "</svg>" +
                            "</span> " +
                            "</a>";
                    }
                    if (peliminar) {
                        buttons +=
                            '<a class="btn btn-sm btn-icon btn-danger" rel="delete" ' +
                            'data-bs-toggle="tooltip" data-bs-placement="top" title="Eliminar" ' +
                            "> " +
                            '<span class="btn-inner"> ' +
                            '<svg width="20" viewBox="0 0 24 24" fill="none" ' +
                            'xmlns="http://www.w3.org/2000/svg" stroke="currentColor"> ' +
                            "<path " +
                            'd="M19.3248 9.46826C19.3248 9.46826 18.7818 16.2033 18.4668 19.0403C18.3168 20.3953 17.4798 21.1893 16.1088 21.2143C13.4998 21.2613 10.8878 21.2643 8.27979 21.2093C6.96079 21.1823 6.13779 20.3783 5.99079 19.0473C5.67379 16.1853 5.13379 9.46826 5.13379 9.46826" ' +
                            'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" ' +
                            'stroke-linejoin="round"></path> ' +
                            '<path d="M20.708 6.23975H3.75" stroke="currentColor" ' +
                            'stroke-width="1.5" stroke-linecap="round" ' +
                            'stroke-linejoin="round"></path>' +
                            "<path" +
                            'd="M17.4406 6.23973C16.6556 6.23973 15.9796 5.68473 15.8256 4.91573L15.5826 3.69973C15.4326 3.13873 14.9246 2.75073 14.3456 2.75073H10.1126C9.53358 2.75073 9.02558 3.13873 8.87558 3.69973L8.63258 4.91573C8.47858 5.68473 7.80258 6.23973 7.01758 6.23973" ' +
                            'stroke="currentColor" stroke-width="1.5" stroke-linecap="round"' +
                            'stroke-linejoin="round"></path>' +
                            "</svg>" +
                            "</span>" +
                            "</a>";
                    }
                    return buttons;
                },
            },
        ],
    });

    //Metodo que permite eliminar fila
    $("#gasto-table tbody").on("click", 'a[rel="delete"]', function (e) {
        var tr = tblGatos.cell($(this).closest("td, li")).index();
        var data = tblGatos.row(tr.row).data();

        Swal.fire({
            title: "¿Estás seguro?",
            text: "No podrás revertirlo",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Aceptar",
        }).then((result) => {
            if (result.value) {
                location.href = "gasto/" + data.id + "/eliminar";
            }
        });
    });
});
