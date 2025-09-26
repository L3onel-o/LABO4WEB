function verificarActividad() {
    var dia = document.getElementById('dia').value;
    var mensaje = document.getElementById('mensaje').value;
    var resultado = document.getElementById('resultado');
    
    if (dia == '') {
        alert('Selecciona un día');
        return;
    }
    
    var actividades = {
        'lunes': 'atender un cliente especifico',
        'martes': 'visitar una agencia fuera de la ciudad',
        'miercoles': 'llevar a mi hija al ballet',
        'jueves': 'priorizar entregas de desarrollo',
        'viernes': 'atender problemas de manera remota',
        'sabado': 'hacer lo que mi esposa quiera'
    };
    
    var textoResultado = '';
    
    if (actividades[dia]) {
        textoResultado = 'Hoy es ' + dia + '. Tienes que: ' + actividades[dia];
    } else {
        textoResultado = 'Hoy es ' + dia + '. No tienes actividades programadas.';
    }
    
    if (mensaje != '') {
        textoResultado += '<br><br>Recordatorio: ' + mensaje;
    }
    
    resultado.innerHTML = textoResultado;
    resultado.style.display = 'block';
}