$(function () {

    $('#clave_sat').select2({
        allowClear: true,
        placeholder: 'Selecciona una clave SAT',
        minimumInputLength: 4,
        ajax: {
            delay: 250,
            type: 'GET',
            dataType: 'json',
            headers: {

                'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
            },
            url: '/producto/clave-sat',
            data: function (params) {
                var query = {
                    search: params.term,
                    accion: 'buscar_clave_sat',
                }
                return query;
            },
            processResults: function (data) {
                return {
                    results: data,
                };
            },

        },


    });

 $('#clave_unidad_sat').select2({
        allowClear: true,
        placeholder: 'Selecciona una clave de unidad SAT',
        minimumInputLength: 4,
        ajax: {
            delay: 250,
            type: 'GET',
            dataType: 'json',
            headers: {

                'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
            },
            url: '/producto/clave-unidad-sat',
            data: function (params) {
                var query = {
                    search: params.term,
                    accion: 'buscar_clave_unidad_sat',
                }
                return query;
            },
            processResults: function (data) {
                return {
                    results: data,
                };
            },

        },


    });



});

