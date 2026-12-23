var tblTickets;
$(function () {
    tblTickets = $("#ticket-table").DataTable({
        scrollX: true,
        autoWidth: false,
        ajax: {
            url: "/ticketData/" + propietario,
            type: "GET",
            data: {},
            dataSrc: "",
        },
        columns: [
            { data: "id" },
            { data: "cliente" },
            { data: "subcuenta" },
            { data: { name: "user_name", lastname: "user_lastname" } },
            { data: "asunto" },
            { data: "prioridad" },
            { data: "fase" },
            { data: "created_at" },
            { data: { id: "id", responsable_id: "responsable_id" } },
        ],
        columnDefs: [
            {
                targets: [0],
                render: function (data, type, row, index) {
                    return index.row + 1;
                },
            },
            {
                targets: [3],
                render: function (data, type, row, index) {
                    return data.user_name + " " + data.user_lastname;
                },
            },
            {
                targets: [5],
                render: function (data, type, row, index) {
                    switch (data) {
                        case "alta":
                            return '<span class="badge rounded-pill bg-danger">Alta</span>';
                            break;
                        case "media":
                            return '<span class="badge rounded-pill bg-warning">Media</span>';
                            break;
                        case "baja":
                            return '<span class="badge rounded-pill bg-success">Baja</span>';
                            break;
                        default:
                            break;
                    }
                },
            },
            {
                targets: [6],
                render: function (data, type, row, index) {
                    switch (data) {
                        case "abierto":
                            return '<span class="badge rounded-pill bg-primary">Abierto</span>';
                            break;
                        case "proceso":
                            return '<span class="badge rounded-pill bg-warning">Proceso</span>';
                            break;
                        case "pendiente":
                            return '<span class="badge rounded-pill bg-info">Pendiente</span>';
                            break;
                        case "resuelto":
                            return '<span class="badge rounded-pill bg-light text-dark">Resuelto</span>';
                            break;
                        case "cerrado":
                            return '<span class="badge rounded-pill bg-secondary">Cerrado</span>';
                            break;
                        default:
                            return (
                                '<span class="badge rounded-pill bg-dark">' +
                                data +
                                "</span>"
                            );

                            break;
                    }
                },
            },
            {
                targets: [-2],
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

                /*     if (data.responsable_id == null) {
                        buttons +=
                            `
                        <a data-bs-toggle="modal" class="btn btn-sm btn-icon btn-warning"
                                data-bs-target="#asignarTicket" onClick="cambiarTicket(` +
                            data.id +
                            `)">
                        <svg class="icon-20" width="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M9.87651 15.2063C6.03251 15.2063 2.74951 15.7873 2.74951 18.1153C2.74951 20.4433 6.01251 21.0453 9.87651 21.0453C13.7215 21.0453 17.0035 20.4633 17.0035 18.1363C17.0035 15.8093 13.7415 15.2063 9.87651 15.2063Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M9.8766 11.886C12.3996 11.886 14.4446 9.841 14.4446 7.318C14.4446 4.795 12.3996 2.75 9.8766 2.75C7.3546 2.75 5.3096 4.795 5.3096 7.318C5.3006 9.832 7.3306 11.877 9.8456 11.886H9.8766Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                        <path d="M19.2036 8.66919V12.6792" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                        <path d="M21.2497 10.6741H17.1597" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                        </a>
                        `;
                    } */
                    if (phistorial) {
                        buttons +=
                            '<a class="btn btn-sm btn-icon btn-primary" data-bs-toggle="tooltip" ' +
                            'data-bs-placement="top" title="Historial de Cambios" ' +
                            'href="logs/' +
                            data.id +
                            '/tickets">' +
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
                            'href="/ticket/' +
                            data.id +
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
                            'href="/ticket/' +
                            data.id +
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
    $("#ticket-table tbody").on("click", 'a[rel="delete"]', function (e) {
        var tr = tblTickets.cell($(this).closest("td, li")).index();
        var data = tblTickets.row(tr.row).data();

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
                location.href = "/tickets/" + data.id + "/eliminar";
            }
        });
    });
});

function cambiarTicket(ticket) {
    document.getElementById("ticket_id").value = ticket;
}
