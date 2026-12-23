var tblGatos;
$(function () {
    tblGatos = $("#factura-table").DataTable({
        scrollX: true,
        autoWidth: false,
        ajax: {
            url: "/facturasData",
            type: "GET",
            data: {},
            dataSrc: "",
        },
        columns: [
            { data: "id" }, //0
            { data: "folio" }, //1
            { data: "cliente" }, //2
            { data: "metodo_pago" }, //3
            { data: "total" }, //4
            { data: "estatus" }, //5
            { data: "pagado" }, //6
            { data: "created_at" }, //7
            { data: "id" }, //8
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
                render: function (data, type, row, index) {
                    data = parseFloat(data);
                    return "$" + data.toLocaleString();
                },
            },
            {
                targets: [5],
                render: function (data, type, row, index) {
                    switch (data) {
                        case "active":
                            return '<span class="badge rounded-pill bg-success">Activa</span>';
                        case "pending":
                            return '<span class="badge rounded-pill bg-warning">Pendiente</span>';
                        case "canceled":
                            return '<span class="badge rounded-pill bg-danger">Cancelada</span>';
                        default:
                            return (
                                '<span class="badge rounded-pill bg-info">' +
                                data +
                                "</span>"
                            );
                    }
                },
            },
            {
                targets: [6],
                class: "text-center",
                render: function (data, type, row, index) {
                    if (data === 1) {
                        return '<span class="badge rounded-pill bg-success">Pagada</span>';
                    }
                    return '<span class="badge rounded-pill bg-danger">No Pagada</span>';
                },
            },
            {
                targets: [7],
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
                render: function (data, type, row) {
                    var buttons = "";
                    if (phistorial) {
                        buttons +=
                            '<a class="btn btn-sm btn-icon btn-primary" data-bs-toggle="tooltip" ' +
                            'data-bs-placement="top" title="Historial de Cambios" ' +
                            'href="logs/' +
                            data +
                            '/facturas">' +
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
                            'data-bs-placement="top" target="_blank" title="Ver"' +
                            'href="/factura/' +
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
                            'data-bs-placement="top" title="XML"' +
                            'href="/factura/' +
                            data +
                            '/xml">' +
                            '<svg class="icon-20" width="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path opacity="0.4" d="M16.191 2H7.81C4.77 2 3 3.78 3 6.83V17.16C3 20.26 4.77 22 7.81 22H16.191C19.28 22 21 20.26 21 17.16V6.83C21 3.78 19.28 2 16.191 2Z" fill="currentColor"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M8.07996 6.6499V6.6599C7.64896 6.6599 7.29996 7.0099 7.29996 7.4399C7.29996 7.8699 7.64896 8.2199 8.07996 8.2199H11.069C11.5 8.2199 11.85 7.8699 11.85 7.4289C11.85 6.9999 11.5 6.6499 11.069 6.6499H8.07996ZM15.92 12.7399H8.07996C7.64896 12.7399 7.29996 12.3899 7.29996 11.9599C7.29996 11.5299 7.64896 11.1789 8.07996 11.1789H15.92C16.35 11.1789 16.7 11.5299 16.7 11.9599C16.7 12.3899 16.35 12.7399 15.92 12.7399ZM15.92 17.3099H8.07996C7.77996 17.3499 7.48996 17.1999 7.32996 16.9499C7.16996 16.6899 7.16996 16.3599 7.32996 16.1099C7.48996 15.8499 7.77996 15.7099 8.07996 15.7399H15.92C16.319 15.7799 16.62 16.1199 16.62 16.5299C16.62 16.9289 16.319 17.2699 15.92 17.3099Z" fill="currentColor"></path></svg>' +
                            "</a>";
                        if (row.pagado == false && row.metodo_pago == "PUE") {
                            buttons += `<button onclick="asignarFacturaPue(${data});" class="btn btn-sm btn-icon btn-primary"  data-bs-toggle="modal" data-bs-target="#pagoModal" title="Pagar">
                            <svg class="icon-32" width="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path opacity="0.4" d="M21.25 13.4764C20.429 13.4764 19.761 12.8145 19.761 12.001C19.761 11.1865 20.429 10.5246 21.25 10.5246C21.449 10.5246 21.64 10.4463 21.78 10.3076C21.921 10.1679 22 9.97864 22 9.78146L21.999 7.10415C21.999 4.84102 20.14 3 17.856 3H6.144C3.86 3 2.001 4.84102 2.001 7.10415L2 9.86766C2 10.0648 2.079 10.2541 2.22 10.3938C2.36 10.5325 2.551 10.6108 2.75 10.6108C3.599 10.6108 4.239 11.2083 4.239 12.001C4.239 12.8145 3.571 13.4764 2.75 13.4764C2.336 13.4764 2 13.8093 2 14.2195V16.8949C2 19.158 3.858 21 6.143 21H17.857C20.142 21 22 19.158 22 16.8949V14.2195C22 13.8093 21.664 13.4764 21.25 13.4764Z" fill="currentColor"></path>
                            <path d="M15.4303 11.5887L14.2513 12.7367L14.5303 14.3597C14.5783 14.6407 14.4653 14.9177 14.2343 15.0837C14.0053 15.2517 13.7063 15.2727 13.4543 15.1387L11.9993 14.3737L10.5413 15.1397C10.4333 15.1967 10.3153 15.2267 10.1983 15.2267C10.0453 15.2267 9.89434 15.1787 9.76434 15.0847C9.53434 14.9177 9.42134 14.6407 9.46934 14.3597L9.74734 12.7367L8.56834 11.5887C8.36434 11.3907 8.29334 11.0997 8.38134 10.8287C8.47034 10.5587 8.70034 10.3667 8.98134 10.3267L10.6073 10.0897L11.3363 8.61268C11.4633 8.35868 11.7173 8.20068 11.9993 8.20068H12.0013C12.2843 8.20168 12.5383 8.35968 12.6633 8.61368L13.3923 10.0897L15.0213 10.3277C15.2993 10.3667 15.5293 10.5587 15.6173 10.8287C15.7063 11.0997 15.6353 11.3907 15.4303 11.5887Z" fill="currentColor"></path>
                            </svg>
                            </button>`;
                        }
                    }
                    if (peliminar) {
                        buttons +=
                            '<a class="btn btn-sm btn-icon btn-danger" rel="delete" ' +
                            'data-bs-toggle="tooltip" data-bs-placement="top" title="Eliminar" ' +
                            'href="/factura/' +
                            data +
                            '/cancelar"' +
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
});

function asignarFacturaPue($id) {
    document.getElementById("factura_id").value = $id;
}
