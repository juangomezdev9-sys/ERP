<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="'rtl'">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ env('APP_NAME') }}</title>

    <!-- Favicon -->
    <link rel="shortcut icon" href="{{ asset('images/recargar.png') }}" />
    <!--CSS-->
    <link rel="stylesheet" href="{{ asset('css/libs.min.css') }}">
    <link rel="stylesheet" href="{{ asset('css/hope-ui.css?v=1.1.0') }}">
    <link rel="stylesheet" href="{{ asset('css/custom.css?v=1.1.0') }}">
    <link rel="stylesheet" href="{{ asset('css/dark.css?v=1.1.0') }}">
    <link rel="stylesheet" href="{{ asset('css/rtl.css?v=1.1.0') }}">
    <link rel="stylesheet" href="{{ asset('css/customizer.css?v=1.1.0') }}">
    <link rel="stylesheet" href="{{ asset('css/loading.css') }}">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

    <!-- importar estilos de Toast y configurar su trasnsparencia -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/latest/toastr.min.css">
    <style>
        #toast-container>.toast {
            opacity: 0.5 !important;
        }

        .toast-top-right {
            top: 50px;
            right: 12px;
        }
    </style>
    <link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />
    <link href="https://cdn.jsdelivr.net/npm/select2-bootstrap-5-theme@1.3.0/dist/select2-bootstrap-5-theme.min.css"
        rel="stylesheet" />


    @yield('head')

</head>

<body class="">
    <!-- loader Start -->
    <div id="loading">
        <div class="loader-body">
            <img src="data:image/png;base64,{{ base64_encode(file_get_contents(public_path('images/recargar.png'))) }}"
                alt="Logo" class="loader-logo">
            <div class="loader-footer">
            </div>
        </div>
    </div>

    <!-- loader END -->
    @include('layouts.sidebar')
    <main class="main-content">
        <div class="position-relative">
            @include('layouts.navbar')
        </div>
        <div class="container-fluid content-inner mt-5 py-0">
            @yield('content')
        </div>
    </main>

    <!-- Importacion y configuracion de Toast -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/latest/toastr.min.js"></script>
    <script>
        toastr.options = {
            "progressBar": true,
            "positionClass": "toast-top-right",
            "showDuration": "300",
            "hideDuration": "1000",
            "timeOut": "3000"
        }
    </script>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>

</body>
<script>
    window.addEventListener('load', function() {
        const loader = document.getElementById('loading');
        if (loader) {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    });
</script>
<!-- Library Bundle Script -->
<script src="{{ asset('js/scripts/core/libs.min.js') }}"></script>

<!-- External Library Bundle Script -->
<script src="{{ asset('js/scripts/core/external.min.js') }}"></script>

<!-- fslightbox Script -->
<script src="{{ asset('js/scripts/plugins/fslightbox.js') }}"></script>

<!-- Settings Script -->
<script src="{{ asset('js/scripts/plugins/setting.js') }}"></script>

<!-- Slider-tab Script -->
<script src="{{ asset('js/scripts/plugins/slider-tabs.js') }}"></script>

<!-- Form Wizard Script -->
<script src="{{ asset('js/scripts/plugins/form-wizard.js') }}"></script>

<!-- App Script -->
<script src="{{ asset('js/hope-ui.js') }}" defer></script>

<script src="{{ asset('js/scripts/funcionesAjax.js') }}"></script>
<script src="{{ asset('js/scripts/datatable.js') }}"></script>
<script src="{{ asset('js/scripts/moment.min.js') }}"></script>

<!--SWEET ALERT-->
<script type="application/javascript" src="{{ asset('js/plugins/sweetalert2/sweetalert2.all.min.js') }}"></script>
<script type="application/javascript" src="{{ asset('js/plugins/sweetalert2/sweetalert2.all.js') }}"></script>
<script type="application/javascript" src="{{ asset('js/plugins/sweetalert2/sweetalert2.js') }}"></script>
<script type="application/javascript" src="{{ asset('js/plugins/sweetalert2/sweetalert2.min.js') }}"></script>

{{-- Highcharts --}}
<script src="{{ asset('assets/highchart/highcharts.js') }}"></script>
<script src="{{ asset('assets/highchart/modules/series-label.js') }}"></script>
<script src="{{ asset('assets/highchart/modules/exporting.js') }}"></script>
<script src="{{ asset('assets/highchart/modules/export-data.js') }}"></script>
<script src="{{ asset('assets/highchart/modules/accessibility.js') }}"></script>
<script src="{{ asset('assets/highchart/modules/data.js') }}"></script>

<script src="{{ asset('js/dashboard/dashboard_graficas.js') }}"></script>

{{-- Select2  --}}
<script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
@stack('javascript')

@if (auth()->check())
    <script>
        window.Laravel = {
            user: {
                id: {{ auth()->id() }},
                name: "{{ auth()->user()->name }}"
            }
        };
        // Configuración MQTT para notificaciones en tiempo real
        window.MqttConfig = {
            broker: 'ws://{{ env('MQTT_HOST') }}:{{ env('MQTT_WS_PORT') }}/mqtt',
            username: '{{ env('MQTT_USERNAME') }}',
            password: '{{ env('MQTT_PASSWORD') }}',
            topicPrefix: '{{ env('MQTT_TOPIC_PREFIX') }}'
        };
    </script>
    <!-- MQTT.js para WebSocket -->
    {{--     <script src="https://unpkg.com/mqtt/dist/mqtt.min.js"></script>
    <!-- Sistema de notificaciones -->
    <script src="{{ asset('js/scripts/notification-system.js') }}"></script> --}}

    <!-- Sonido de notificación -->
    <audio id="notification-sound" preload="auto">
        <source src="{{ asset('sound/notification.mp3') }}" type="audio/mpeg">
    </audio>
@endif

</html>
