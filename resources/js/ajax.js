function submit_with_ajax(url, method, data, callback) {

    $.ajax({

        url: url,
        type: method,
        data: data,
        processData: false,
        contentType: false,
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        },

        success: function (response) {

            callback(response);

        },

        error: function (xhr) {

            let mensaje = "Ocurrió un error.";

            if (xhr.responseJSON && xhr.responseJSON.message) {
                mensaje = xhr.responseJSON.message;
            }

            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: mensaje
            });

            console.error(xhr);

        }

    });

}
