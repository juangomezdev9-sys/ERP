$(function () {
    $("#tblListado").DataTable({
        autoWidth: false,
        scrollX: true,
    });
    $("#tblListado5").DataTable({
        autoWidth: false,
        scrollX: true,
        pageLength: 5,
    });
    $("#tblListadoResponsiva").DataTable({
        autoWidth: false,
        responsive: true,
    });
    $(".frmEliminar").on("submit", function (e) {
        e.preventDefault();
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
                e.currentTarget.submit();
            }
        });
    });
});
