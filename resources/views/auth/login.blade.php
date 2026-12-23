<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Iniciar Sesión - {{ config('app.name') }}</title>
    {{-- Verifica que estos archivos existan en la carpeta public/ --}}
    {{-- <link rel="stylesheet" href="{{ asset('css/libs.min.css') }}" --}}
    <link rel="stylesheet" href="{{ asset('css/hope-ui.css') }}">
</head>

<body>
    <section class="login-content">
        <div class="row m-0 align-items-center bg-white vh-100">
            <div class="col-md-6">
                <div class="row justify-content-center">
                    <div class="col-md-10">
                        <div class="card card-transparent shadow-none d-flex justify-content-center mb-0 auth-card">
                            <div class="card-body">
                                {{--      <a href="{{ route('dashboard') }}" class="navbar-brand d-flex align-items-center mb-3">
                                    <svg width="30" class="text-primary" viewBox="0 0 30 30" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <rect x="-0.757324" y="19.2427" width="28" height="4" rx="2"
                                            transform="rotate(-45 -0.757324 19.2427)" fill="currentColor" />
                                        <rect x="7.72803" y="27.728" width="28" height="4" rx="2"
                                            transform="rotate(-45 7.72803 27.728)" fill="currentColor" />
                                        <rect x="10.5366" y="16.3945" width="16" height="4" rx="2"
                                            transform="rotate(45 10.5366 16.3945)" fill="currentColor" />
                                        <rect x="10.5562" y="-0.556152" width="28" height="4" rx="2"
                                            transform="rotate(45 10.5562 -0.556152)" fill="currentColor" />
                                    </svg>
                                </a> --}}

                                <h2 class="mb-2 text-center">Iniciar Sesión</h2>
                                <p class="text-center">Inicia sesión para mantenerte conectado</p>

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

                                <form method="POST" action="{{ route('login') }}">
                                    @csrf
                                    <div class="row">
                                        <div class="col-lg-12">
                                            <div class="form-group">
                                                <label for="email" class="form-label">Email</label>
                                                <input id="email" type="email" name="email"
                                                    value="{{ old('email') }}" class="form-control"
                                                    placeholder="admin@example.com" required autofocus>
                                            </div>
                                        </div>
                                        <div class="col-lg-12">
                                            <div class="form-group">
                                                <label for="password" class="form-label">Contraseña</label>
                                                <input id="password" class="form-control" type="password"
                                                    placeholder="********" name="password" required
                                                    autocomplete="current-password">
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            <div class="form-check mb-3">
                                                <input type="checkbox" class="form-check-input" id="remember"
                                                    name="remember">
                                                <label class="form-check-label" for="remember">Recordarme</label>
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            {{-- <a href="{{ route('auth.recoverpw') }}" class="float-end">¿Olvidaste tu contraseña?</a> --}}
                                        </div>
                                    </div>
                                    <div class="d-flex justify-content-center">
                                        <button type="submit" class="btn btn-primary">Iniciar sesión</button>
                                    </div>

                                    <div class="d-flex justify-content-center"></div>
                                    <p class="mt-3 text-center">
                                        ¿No tienes una cuenta?
                                        <a href="{{ route('register') }}" class="text-underline">Registrarme</a>
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-6 d-md-block d-none bg-primary p-0 mt-n1 vh-100 overflow-hidden">

                <img src="{{ asset('images/login/infra.png') }}" class="img-fluid gradient animated-scaleX" alt="images">
                    alt="images">
            </div>
        </div>
    </section>
</body>

</html>
