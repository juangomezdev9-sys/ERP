// Variable global para los datos de facturas
let datosFacturas = {};

function cambiarGraficaFacturas(tipo) {
    document.getElementById('btnFacturasMes').classList.remove('active');
    document.getElementById('btnFacturasCliente').classList.remove('active');

    if (tipo === 'mes') {
        document.getElementById('btnFacturasMes').classList.add('active');

        // Gráfica de barras para facturas por mes
        Highcharts.chart('chartFacturas', {
            chart: {
                type: 'column',
                backgroundColor: 'transparent',
            },
            title: { text: null },
            xAxis: {
                categories: datosFacturas.meses || [],
                title: { text: 'Meses del año' }
            },
            yAxis: {
                title: { text: 'Facturación ($)' },
                labels: {
                    formatter: function () {
                        return '$' + Highcharts.numberFormat(this.value, 0);
                    }
                },
                min: 0
            },
            plotOptions: {
                column: {
                    dataLabels: {
                        enabled: true,
                        formatter: function () {
                            if (this.y === 0) {
                                return '$0';
                            }
                            return '$' + Highcharts.numberFormat(this.y, 0);
                        },
                        style: {
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333'
                        }
                    },
                    borderRadius: 4,
                    pointPadding: 0.1,
                    groupPadding: 0.1
                }
            },
            tooltip: {
                formatter: function () {
                    return '<b>' + this.x + '</b><br/>' +
                        'Facturación: <b>$' + Highcharts.numberFormat(this.y, 2) + '</b>';
                }
            },
            series: [{
                name: 'Facturación mensual',
                data: datosFacturas.totales || [],
                zones: [{
                    color: '#007bff'
                }]
            }],
            credits: { enabled: false },
            legend: { enabled: false }
        });

    } else if (tipo === 'cliente') {
        document.getElementById('btnFacturasCliente').classList.add('active');

        // Calcular total general para el centro
        const totalGeneral = datosClientes.totales.reduce((sum, total) => sum + total, 0);

        // Crear la gráfica
        Highcharts.chart('chartFacturas', {
            chart: {
                type: 'pie',
                custom: {},
                events: {
                    render() {
                        const chart = this,
                            series = chart.series[0];
                        let customLabel = chart.options.chart.custom.label;

                        if (!customLabel) {
                            customLabel = chart.options.chart.custom.label =
                                chart.renderer.label(
                                    'Total<br/>' +
                                    '<strong>$' + totalGeneral.toLocaleString('es-MX') + '</strong>'
                                )
                                    .css({
                                        color: '#000',
                                        textAnchor: 'middle'
                                    })
                                    .add();
                        }

                        const x = series.center[0] + chart.plotLeft,
                            y = series.center[1] + chart.plotTop -
                                (customLabel.attr('height') / 2);

                        customLabel.attr({
                            x,
                            y
                        });

                        customLabel.css({
                            fontSize: `${series.center[2] / 12}px`
                        });
                    }
                }
            },
            accessibility: {
                point: {
                    valueSuffix: '%'
                }
            },
            title: {
                text: 'Facturación por Cliente'
            },
            subtitle: {
                text: 'Mes en curso'
            },
            tooltip: {
                pointFormat: 'Facturación: <b>${point.y:,.0f}</b><br/>' +
                    'Porcentaje: <b>{point.percentage:.1f}%</b>',
                useHTML: true
            },
            legend: {
                enabled: true
            },
            plotOptions: {
                series: {
                    allowPointSelect: true,
                    cursor: 'pointer',
                    borderRadius: 8,
                    dataLabels: [{
                        enabled: true,
                        distance: 20,
                        format: '{point.name}',
                        style: {
                            fontWeight: 'bold',
                            color: '#333'
                        }
                    }, {
                        enabled: true,
                        distance: -15,
                        format: '{point.percentage:.1f}%',
                        style: {
                            fontSize: '0.9em',
                            fontWeight: 'bold',
                            color: 'white'
                        }
                    }],
                    showInLegend: true
                }
            },
            series: [{
                name: 'Facturación',
                colorByPoint: true,
                innerSize: '70%',
                data: datosClientes.clientes.map((cliente, index) => ({
                    name: cliente,
                    y: datosClientes.totales[index]
                }))
            }]
        });
    }
}

//Graficas para pagos
let pagosMes = {};

function cambiarGraficaPagos(tipo) {
    document.getElementById('btnPagosMensual').classList.remove('active');
    document.getElementById('btnPagosCliente').classList.remove('active');

    if (tipo === 'mensual') {
        document.getElementById('btnPagosMensual').classList.add('active');

        // Gráfica de barras para saldo pagado por mes
        Highcharts.chart('chartPagos', {
            chart: {
                type: 'column',
                backgroundColor: 'transparent',
            },
            title: { text: null },
            xAxis: {
                categories: pagosMes.meses || [],
                title: { text: 'Meses del año' }
            },
            yAxis: {
                title: { text: 'Total Pagado ($)' },
                labels: {
                    formatter: function () {
                        return '$' + Highcharts.numberFormat(this.value, 0);
                    }
                },
                min: 0
            },
            plotOptions: {
                column: {
                    dataLabels: {
                        enabled: true,
                        formatter: function () {
                            if (this.y === 0) {
                                return '$0';
                            }
                            return '$' + Highcharts.numberFormat(this.y, 0);
                        },
                        style: {
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333'
                        }
                    },
                    borderRadius: 4,
                    pointPadding: 0.1,
                    groupPadding: 0.1
                }
            },
            tooltip: {
                formatter: function () {
                    return '<b>' + this.x + '</b><br/>' +
                        'Facturación pagada: <b>$' + Highcharts.numberFormat(this.y, 2) + '</b>';
                }
            },
            series: [{
                name: 'Facturación pagada mensual',
                data: pagosMes.totales || [],
                zones: [{
                    color: '#007bff'
                }]
            }],
            credits: { enabled: false },
            legend: { enabled: false }
        });

    } else if (tipo === 'cliente') {
        document.getElementById('btnPagosCliente').classList.add('active');

        // Crear la gráfica
        Highcharts.chart('chartPagos', {
            chart: {
                type: 'pie',
                backgroundColor: 'transparent',
                animation: {
                    duration: 1500,
                    easing: 'easeOutBounce'
                },
                events: {
                    render() {
                        const chart = this,
                            series = chart.series[0];
                        let customLabel = chart.options.chart.custom?.label;

                        if (!customLabel) {
                            customLabel = chart.options.chart.custom = chart.options.chart.custom || {};
                            customLabel.label = chart.renderer.label(
                                'Total<br/><strong>$' + totalGeneral.toLocaleString('es-MX') + '</strong>'
                            )
                                .css({
                                    color: '#000',
                                    textAnchor: 'middle',
                                    fontWeight: 'bold'
                                })
                                .add();
                        }

                        const x = series.center[0] + chart.plotLeft,
                            y = series.center[1] + chart.plotTop - (customLabel.label.attr('height') / 2);

                        customLabel.label.attr({ x, y });
                        customLabel.label.css({ fontSize: `${series.center[2] / 8}px` });
                    }
                }
            },
            title: {
                text: 'Facturación pagada por Cliente',
                style: {
                    fontWeight: 'bold',
                    fontSize: '18px'
                }
            },
            subtitle: {
                text: 'Facturas activas',
                style: {
                    fontStyle: 'italic',
                    color: '#666'
                }
            },
            tooltip: {
                animation: true,
                backgroundColor: '#f9f9f9',
                borderColor: '#007bff',
                borderRadius: 8,
                shadow: true,
                style: {
                    color: '#007bff',
                    fontWeight: 'bold'
                },
                pointFormat: 'Facturación pagada: <b>${point.y:,.0f}</b><br/>',
                useHTML: true
            },
            legend: {
                enabled: true,
                itemStyle: {
                    fontWeight: 'bold',
                    color: '#333'
                },
                itemHoverStyle: {
                    color: '#007bff'
                }
            },
            accessibility: {
                point: {
                    valueSuffix: '%'
                }
            },
            plotOptions: {
                pie: {
                    allowPointSelect: true,
                    cursor: 'pointer',
                    borderRadius: 8,
                    shadow: {
                        color: 'rgba(0,0,0,0.15)',
                        offsetX: 1,
                        offsetY: 1,
                        opacity: 0.6,
                        width: 8
                    },
                    startAngle: 90,
                    endAngle: 450,
                    states: {
                        hover: {
                            enabled: true,
                            brightness: 0.1,
                            halo: {
                                size: 12,
                                opacity: 0.25
                            }
                        },
                        select: {
                            enabled: true,
                            borderColor: '#007bff',
                            borderWidth: 3,
                            shadow: false
                        }
                    },
                    dataLabels: [{
                        enabled: true,
                        distance: 20,
                        format: '{point.name}',
                        style: {
                            fontWeight: 'bold',
                            color: '#333'
                        },
                        animation: {
                            duration: 800,
                            easing: 'easeOutBounce'
                        }
                    }, {
                        enabled: true,
                        distance: -15,
                        format: '{point.percentage:.1f}%',
                        style: {
                            fontSize: '0.9em',
                            fontWeight: 'bold',
                            color: 'white',
                            textOutline: '0px contrast'
                        },
                        animation: {
                            duration: 800,
                            easing: 'easeOutBounce'
                        }
                    }],
                    showInLegend: true,
                    point: {
                        events: {
                            select: function () {
                                this.slice(true);
                            },
                            unselect: function () {
                                this.slice(false);
                            }
                        }
                    }
                }
            },
            series: [{
                name: 'Facturación pagada',
                colorByPoint: true,
                data: pagosCliente.clientes.map((cliente, index) => ({
                    name: cliente,
                    y: pagosCliente.totales[index]
                }))
            }],
            credits: { enabled: false }
        });


    }
}

//Graficas de gastos
let gastoMes = {};

function cambiarGraficaGastos(tipo) {
    document.getElementById('btnGastosMensual').classList.remove('active');
    document.getElementById('btnGastosProveedor').classList.remove('active');

    if (tipo === 'mensual') {
        document.getElementById('btnGastosMensual').classList.add('active');

        // Gráfica de barras para gastos por mes
        Highcharts.chart('chartGastos', {
            chart: {
                type: 'bar',
                backgroundColor: 'transparent'
            },
            title: {
                text: 'Gastos Mensuales del Año',
                style: {
                    fontSize: '18px',
                    fontWeight: 'bold'
                }
            },
            subtitle: {
                text: 'Distribución de gastos por mes'
            },
            xAxis: {
                categories: gastoMes.meses || [],
                title: {
                    text: null
                },
                gridLineWidth: 1,
                lineWidth: 0
            },
            yAxis: {
                min: 0,
                title: {
                    text: 'Gasto Total ($)',
                    align: 'high'
                },
                labels: {
                    overflow: 'justify',
                    formatter: function () {
                        return '$' + Highcharts.numberFormat(this.value, 0);
                    }
                },
                gridLineWidth: 0
            },
            tooltip: {
                formatter: function () {
                    return '<b>' + this.point.category + '</b><br/>' +
                        'Gastos: <b>$' + Highcharts.numberFormat(this.y, 2) + '</b>';
                }
            },
            plotOptions: {
                bar: {
                    borderRadius: 10,
                    dataLabels: {
                        enabled: true,
                        inside: false,
                        align: 'right',
                        formatter: function () {
                            if (this.y === 0) {
                                return '$0';
                            }
                            return '$' + Highcharts.numberFormat(this.y, 0);
                        },
                        style: {
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333'
                        }
                    },
                    groupPadding: 0.1,
                    pointPadding: 0.1
                }
            },
            legend: {
                enabled: false
            },
            credits: {
                enabled: false
            },
            series: [{
                name: 'Gastos mensuales',
                data: gastoMes.totales || [],
                color: '#007bff'
            }]
        });

    } else if (tipo === 'proveedor') {
        document.getElementById('btnGastosProveedor').classList.add('active');

        const datosProveedores = gastoProveedor.proveedores.map((proveedor, index) => ({
            name: proveedor,
            value: gastoProveedor.totales[index],
            color: `hsl(${(index * 360) / gastoProveedor.proveedores.length}, 70%, 50%)`
        }));

        // Crear la gráfica

        Highcharts.chart('chartGastos', {
            chart: {
                type: 'bar',
                backgroundColor: 'transparent',
                animation: {
                    duration: 2000
                }
            },
            title: {
                text: 'Gastos por Proveedores - Mes Actual',
                style: {
                    fontSize: '18px',
                    fontWeight: 'bold'
                }
            },
            subtitle: {
                text: ''
            },
            xAxis: {
                type: 'category',
                title: {
                    text: null
                },
                gridLineWidth: 1,
                lineWidth: 0,
                labels: {
                    style: {
                        fontSize: '12px',
                        fontWeight: 'bold'
                    }
                }
            },
            yAxis: {
                min: 0,
                title: {
                    text: 'Gasto Total ($)',
                    align: 'high'
                },
                labels: {
                    overflow: 'justify',
                    formatter: function () {
                        return '$' + Highcharts.numberFormat(this.value, 0);
                    }
                },
                gridLineWidth: 0
            },
            tooltip: {
                formatter: function () {
                    return '<b>' + this.point.name + '</b><br/>' +
                        'Gasto Total: <b>$' + Highcharts.numberFormat(this.y, 2) + '</b><br/>' +
                        'Ranking: <b>#' + (this.point.index + 1) + '</b>';
                }
            },
            plotOptions: {
                bar: {
                    borderRadius: 8,
                    animation: {
                        duration: 1500,
                        easing: 'easeOutBounce'
                    },
                    dataLabels: {
                        enabled: true,
                        inside: false,
                        align: 'right',
                        formatter: function () {
                            return '$' + Highcharts.numberFormat(this.y, 0);
                        },
                        style: {
                            fontSize: '11px',
                            fontWeight: 'bold',
                            color: '#333',
                            textOutline: 'none'
                        }
                    },
                    groupPadding: 0.05,
                    pointPadding: 0.05,
                    colorByPoint: true
                }
            },
            legend: {
                enabled: false
            },
            credits: {
                enabled: false
            },
            series: [{
                name: 'Gastos por Proveedor',
                data: datosProveedores.map((item, index) => ({
                    name: item.name,
                    y: item.value,
                    color: item.color,
                    index: index
                })),
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }]
        });
    }
}
// Grafica por cobrar por cliente
function crearGraficaAdeudos() {

    const totalAdeudos = porCobrar.pendiente.reduce((sum, pendiente) => sum + pendiente, 0);

    // Crear la gráfica
    Highcharts.chart('chartAdeudos', {
        chart: {
            type: 'pie',
            backgroundColor: 'transparent',
            custom: {},
            events: {
                render() {
                    const chart = this,
                        series = chart.series[0];
                    let customLabel = chart.options.chart.custom.label;

                    if (!customLabel) {
                        customLabel = chart.options.chart.custom.label =
                            chart.renderer.label(
                                'Total por Cobrar<br/>' +
                                '<strong>$' + totalAdeudos.toLocaleString('es-MX') + '</strong>'
                            )
                                .css({
                                    color: '#000',
                                    textAnchor: 'middle',
                                    fontWeight: 'bold'
                                })
                                .add();
                    }

                    const x = series.center[0] + chart.plotLeft,
                        y = series.center[1] + chart.plotTop -
                            (customLabel.attr('height') / 2);

                    customLabel.attr({
                        x,
                        y
                    });

                    customLabel.css({
                        fontSize: `${series.center[2] / 12}px`
                    });
                }
            }
        },
        accessibility: {
            point: {
                valueSuffix: '%'
            }
        },
        title: {
            text: null
        },
        tooltip: {
            pointFormat: 'Adeudo: <b>${point.y:,.0f}</b><br/>' +
                'Porcentaje: <b>{point.percentage:.1f}%</b>',
            useHTML: true
        },
        legend: {
            enabled: true,
            layout: 'vertical',
            align: 'right',
            verticalAlign: 'middle',
            itemStyle: {
                fontSize: '12px',
                fontWeight: 'bold'
            }
        },
        plotOptions: {
            series: {
                allowPointSelect: true,
                cursor: 'pointer',
                borderRadius: 8,
                dataLabels: [{
                    enabled: true,
                    distance: 20,
                    format: '{point.name}',
                    style: {
                        fontWeight: 'bold',
                        color: '#333',
                        fontSize: '11px'
                    }
                }, {
                    enabled: true,
                    distance: -15,
                    format: '{point.percentage:.1f}%',
                    style: {
                        fontSize: '0.9em',
                        fontWeight: 'bold',
                        color: 'white'
                    }
                }],
                showInLegend: true,
                colors: [
                    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
                    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
                ]
            }
        },
        series: [{
            name: 'Adeudos',
            colorByPoint: true,
            innerSize: '70%',
            data: porCobrar.clientes.map((cliente, index) => ({
                name: cliente,
                y: porCobrar.pendiente[index]
            }))
        }],
        credits: { enabled: false }
    });
}



// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('chartFacturas') && document.getElementById('chartPagos') && document.getElementById('chartGastos')) {
        cambiarGraficaFacturas('mes');
        cambiarGraficaPagos('mensual');
        cambiarGraficaGastos('mensual');
    }
    if (document.getElementById('chartAdeudos')) {
        crearGraficaAdeudos();
    }
});
