<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Registrarse - {{ config('app.name') }}</title>

    {{-- Verifica que estos archivos existan en la carpeta public/ --}}
    <link rel="stylesheet" href="{{ asset('css/libs.min.css') }}">
    <link rel="stylesheet" href="{{ asset('css/hope-ui.css') }}">
</head>

<body>
    <section class="login-content">
        <div class="row m-0 align-items-center bg-white vh-100">
            <div class="col-md-6 d-md-block d-none bg-primary p-0 mt-n1 vh-100 overflow-hidden">
                <img src="{{ asset('images/auth/05.png') }}" class="img-fluid gradient-main animated-scaleX"
                    alt="images">
            </div>
            <div class="col-md-6">
                <div class="row justify-content-center">
                    <div class="col-md-10">
                        <div class="card card-transparent auth-card shadow-none d-flex justify-content-center mb-0">
                            <div class="card-body">
                                {{--   <a href="{{ route('dashboard') }}" class="navbar-brand d-flex align-items-center mb-3"> --}}


                                </a>

                                <h2 class="mb-2 text-center">Registrarse en {{ config('app.name') }}</h2>
                                <p class="text-center">Crea tu cuenta</p>

                                {{-- Mensaje de estado --}}
                                @if (session('status'))
                                    <div class="alert alert-success mb-4">{{ session('status') }}</div>
                                @endif

                                {{-- Errores de validación --}}
                                @if ($errors->any())
                                    <div class="alert alert-danger mb-4">
                                        @foreach ($errors->all() as $error)
                                            <div>{{ $error }}</div>
                                        @endforeach
                                    </div>
                                @endif

                                <form method="POST" action="{{ route('register') }}">
                                    @csrf
                                    <div class="row">
                                        <div class="col-lg-6">
                                            <div class="form-group">
                                                <label for="first_name" class="form-label">Nombre Completo</label>
                                                <input id="first_name" name="first_name" value="{{ old('first_name') }}"
                                                    class="form-control" type="text" required autofocus>
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            <div class="form-group">
                                                <label for="last_name" class="form-label">Apellido</label>
                                                <input id="last_name" class="form-control" type="text"
                                                    name="last_name" value="{{ old('last_name') }}" required>
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            <div class="form-group">
                                                <label for="email" class="form-label">Email <span
                                                        class="text-danger">*</span></label>
                                                <input id="email" class="form-control" type="email" name="email"
                                                    value="{{ old('email') }}" required>
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            <div class="form-group">
                                                <label for="phone_number" class="form-label">Número de Teléfono</label>
                                                <input id="phone_number" class="form-control" type="text"
                                                    name="phone_number" value="{{ old('phone_number') }}">
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            <div class="form-group">
                                                <label for="password" class="form-label">Contraseña</label>
                                                <input id="password" class="form-control" type="password"
                                                    name="password" required autocomplete="new-password">
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            <div class="form-group">
                                                <label for="password_confirmation" class="form-label">Confirmar
                                                    Contraseña</label>
                                                <input id="password_confirmation" class="form-control" type="password"
                                                    name="password_confirmation" required autocomplete="new-password">
                                            </div>
                                        </div>
                                        <div class="d-flex justify-content-center">
                                            <div class="form-check mb-3">
                                                <input type="checkbox" class="form-check-input" id="terms"
                                                    name="terms" required>
                                                <label class="form-check-label" for="terms">Estoy de acuerdo con
                                                    los términos
                                                    de uso</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-flex justify-content-center">
                                        <button type="submit" class="btn btn-primary">{{ __('Registrarse') }}</button>
                                    </div>


                                    <div class="d-flex justify-content-center">

                                    </div>
                                    <p class="mt-3 text-center">
                                        ¿Ya tienes una cuenta?
                                        <a href="{{ route('login') }}" class="text-underline">Iniciar Sesión</a>
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</body>

</html>
