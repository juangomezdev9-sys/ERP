

function message_error(obj) {
    var html = '';
    if (typeof (obj) === 'object') {
        html = '<ul style="text-align: left;">';
        $.each(obj, function (key, value) {
            html += '<li>' + key + ': ' + value + '</li>';
        });
        html += '</ul>';
    } else {
        html = '<p>' + obj + '</p>';
    }
    Swal.fire({
        title: '¡Error!',
        html: html,
        icon: 'error'
    });
}
function submit_with_ajax(url, metodo, parameters, callback) {

    $.ajax({
        url: url,
        type: metodo,
        data: parameters,
        dataType: 'json',
        processData: false,
        contentType: false,
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        },
    }).done(function (data) {
        if (!data.hasOwnProperty('error')) {
            callback(data);
            return false;
        }
        message_error(data.error);

    }).fail(function (jqXHR) {

    console.log(jqXHR.status);
//agregado para mostrar el error de validacion de laravel
    if (jqXHR.responseJSON) {

        if (jqXHR.responseJSON.error) {
            message_error(jqXHR.responseJSON.error);
            return;
        }

        if (jqXHR.responseJSON.message) {
            message_error(jqXHR.responseJSON.message);
            return;
        }

    }



    }).always(function (data) {

    });
}


function submit_with_ajax_delay(url, metodo, parameters, callback) {
    var btnSubmit = document.getElementById('btnSubmit');
    var spinner = document.getElementById('spinner');
    btnSubmit.setAttribute('disabled', 'true');
    spinner.setAttribute('class', 'spinner-grow spinner-grow-sm');

    $.ajax({
        url: url,
        type: metodo,
        data: parameters,
        dataType: 'json',
        processData: false,
        contentType: false,
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        },
    }).done(function (data) {
        btnSubmit.removeAttribute('disabled');
        spinner.setAttribute('class', '');
        if (!data.hasOwnProperty('error')) {
            callback(data);
            return false;
        }

    }).fail(function (jqXHR, textStatus, errorThrown) {
        // Remover el spinner de carga y activar boton
        btnSubmit.removeAttribute('disabled');
        spinner.setAttribute('class', '');

        // Error que retorna laravel al validar
        if (jqXHR.status === 422) {
            let jsonResponse = jqXHR.responseJSON;

            // imprimir todos los errores que vienen en la respuesta
            let errores = jsonResponse.errors;
            let arrayErrores = [];
            for (let error in errores) {
                let errorActual = errores[error];
                arrayErrores.push(errorActual[0]);
            }

            // Estructura de alerta
            let card = `
                <div>
                    <h6 style = "margin-bottom: 10px; color: white; font-weight: bold;">${jsonResponse.message}</h6>
                    <ul margin: 0;">
                        ${arrayErrores.map(error => `<li style="margin-bottom: 4px;">${error}</li>`).join('')}
                    </ul>
                </div>
                `;

            toastr.error(card);

            return;
        }

        toastr.error('Error de servidor. ("' + jqXHR.status + '")');



    }).always(function (data) {

    });
}
