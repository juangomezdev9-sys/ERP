$(function () {
    // Search client
    $('#clave_unidad')
        .select2({
            theme: "classic",
            language: "es",
            allowClear: true,
            ajax: {
                delay: 250,
                type: "GET",
                headers: {
                    "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr(
                        "content"
                    ),
                },
                url: "/clave_unidad",
                data: function (params) {
                    var queryParameters = {
                        term: params.term,
                        action: "search_unit",
                    };
                    return queryParameters;
                },
                processResults: function (data) {
                    return {
                        results: data,
                    };
                },
                templateSelection: function (data) {},
            },
            placeholder: "Ingrese la clave de la unidad",
            minimumInputLength: 2,
        })
        .on("select2:select", function (e) {
            var data = e.params.data;
            document.getElementById("unit_code").value = data.id;
        });

    // Search client
    $("#clave_producto").select2({
        theme: "classic",
        language: "es",
        ajax: {
            delay: 250,
            type: "GET",
            headers: {
                "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
            },
            url: "/clave_producto",
            data: function (params) {
                var queryParameters = {
                    term: params.term,
                    action: "search_code",
                };
                return queryParameters;
            },
            processResults: function (data) {
                return {
                    results: data,
                };
            },
        },
        placeholder: "Ingrese la clave del producto o servicio",
        minimumInputLength: 8,
    });
});
