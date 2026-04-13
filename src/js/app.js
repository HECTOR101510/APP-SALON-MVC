let paso=1;
const pasoInicial=1;
const pasoFinal=3;

const cita={
    id: '',
    nombre: null,
    fecha: null,
    hora: null,
    servicios: []
}

document.addEventListener('DOMContentLoaded', function() {
    iniciarApp();
});

function iniciarApp() {
    mostrarSeccion();//Muestra la sección actual
    tabs();// Cambia la sección cuando se presionen los botones de navegación
    botonesPaginador();//Agrega o quita los botones de paginación

    consultarAPI();//Consulta la API de PHP para obtener los servicios
    idCliente();//Anade el id del cliente al objeto cita
    nombreCliente();//Anade el nombre del cliente al objeto cita
    seleccionarFecha();//Anade la fecha de la cita al objeto cita
    seleccionarHora();//Anade la hora de la cita al objeto cita

    mostrarResumen();//Muestra el resumen de la cita
}

function mostrarSeccion(){
    //Ocultar la sección que tenga la clase mostrar
    const seccionAnterior = document.querySelector('.mostrar');//Selecciona la sección que tenga la clase mostrar
    if(seccionAnterior){
        seccionAnterior.classList.remove('mostrar');//Elimina la clase mostrar de la sección anterior
    }
    
    //Seleccionar la sección con el paso...
    const pasoSelector=`#paso-${paso}`;
    const seccion= document.querySelector(pasoSelector);
    seccion.classList.add('mostrar');

    //Quitar la clase actual al tab anterior
    const tabAnterior = document.querySelector('.tabs .actual');
    if(tabAnterior){
        tabAnterior.classList.remove('actual');
    }

    //Resalta el tabs actual
    const tab= document.querySelector(`[data-paso="${paso}"]`);
    tab.classList.add('actual');
}

function tabs() {
    const botones = document.querySelectorAll('.tabs button');//una variable que contiene todos los botones de navegación
    botones.forEach(boton =>{//recorre cada uno de los botones de navegación
        boton.addEventListener('click', function(e){//agrega un evento de click a cada uno de los botones de navegación
           paso = parseInt(e.target.dataset.paso);//actualiza el valor de la variable paso con el valor del atributo data-paso del botón que se ha presionado
              mostrarSeccion();//muestra la sección correspondiente al valor de la variable paso
              botonesPaginador();
              paginaSiguiente();
              paginaAnterior();
            });
    })
}

function botonesPaginador() {
    const paginaSiguiente = document.querySelector('#siguiente');
    const paginaAnterior = document.querySelector('#anterior');

    if(paso === 1){
        paginaAnterior.classList.add('ocultar');
        paginaSiguiente.classList.remove('ocultar');
    }
    else if(paso === 2){
        paginaAnterior.classList.remove('ocultar');
        paginaSiguiente.classList.remove('ocultar');
    }
    else if(paso === 3){
        paginaSiguiente.classList.add('ocultar');
        paginaAnterior.classList.remove('ocultar');
        mostrarResumen();
    }
    mostrarSeccion();
}

function paginaAnterior() {
    const paginaAnterior = document.querySelector('#anterior');
    paginaAnterior.addEventListener('click', function(){
        if(paso<=pasoInicial) return;
        paso--;
        botonesPaginador();
    });
}

function paginaSiguiente() {
    const paginaSiguiente = document.querySelector('#siguiente');
    paginaSiguiente.addEventListener('click', function(){
        if(paso>=pasoFinal) return;
        paso++;
        botonesPaginador();
    });
}

async function consultarAPI() {//funcion asincrona para consultar la API de PHP y obtener los servicios
    try {
        //location.origin es la URL de la página actual, por ejemplo: http://localhost:3000
        const url=`${location.origin}/api/servicios`;//url de la API de PHP para obtener los servicios
        const resultado = await fetch(url);//espera a que se obtenga la respuesta de la API de PHP
        const servicios = await resultado.json();//espera a que se convierta la respuesta de la API de PHP a formato JSON
        mostrarServicios(servicios);    
    } catch (error) {
        console.log(error);
    }
}

function mostrarServicios(servicios) {
    servicios.forEach(servicio => {
        const {id, nombre, precio} = servicio;//destructuring para obtener el id, nombre y precio de cada servicio
        
        const nombreServicio = document.createElement('P');//crea un elemento p para mostrar el nombre del servicio
        nombreServicio.classList.add('nombre-servicio');//agrega la clase nombre-servicio al elemento p
        nombreServicio.textContent = nombre;

        const precioServicio = document.createElement('P');//crea un elemento p para mostrar el precio del servicio
        precioServicio.classList.add('precio-servicio');//agrega la clase precio-servicio al elemento p
        precioServicio.textContent = `$${precio}`;

        const servicioDiv = document.createElement('DIV');//crea un elemento div para contener el nombre y el precio del servicio
        servicioDiv.classList.add('servicio');//agrega la clase servicio al elemento div
        servicioDiv.dataset.idServicio = id;//agrega un atributo data-id-servicio al elemento div con el valor del id del servicio
        
        servicioDiv.addEventListener('click', function(){//agrega un evento de click al elemento div para seleccionar el servicio
            seleccionarServicio(servicio);
        });
        
        servicioDiv.appendChild(nombreServicio);//agrega el elemento p del nombre del servicio al elemento div
        servicioDiv.appendChild(precioServicio);

        document.querySelector('#servicios').appendChild(servicioDiv);//agrega el elemento div al contenedor de servicios
    });
}

function seleccionarServicio(servicio) {
    const {id} = servicio;//destructuring para obtener el id del servicio seleccionado
    const {servicios}=cita;//hacemos una copia de cita 
    //Identificar el elemento que le damos click
    const divServicio= document.querySelector(`[data-id-servicio="${id}"]`);//seleccionamos el elemento div del servicio seleccionado

    //Comprobamos si el servicio ya fue agregado a la cita
    if(servicios.some(agregado => agregado.id === id)){//Aqui comprobamos si el servicio seleccionado ya fue agregado a la cita, utilizando el método some() para verificar si algún servicio en la lista de servicios de la cita tiene el mismo id que el servicio seleccionado
        //Eliminarlo 
        cita.servicios = servicios.filter(agregado => agregado.id !== id);//Si el servicio seleccionado ya fue agregado a la cita, lo eliminamos de la lista de servicios de la cita utilizando el método filter() para crear una nueva lista que excluya el servicio con el mismo id que el servicio seleccionado
         divServicio.classList.remove('seleccionado');
    }else{
        cita.servicios=[...servicios, servicio];//agregamos el servicio seleccionado a la copia de cita
        divServicio.classList.add('seleccionado');
    }
}
function idCliente() {
    const id= document.querySelector('#id').value;
    cita.id=id;
}
function nombreCliente() {
    const nombre= document.querySelector('#nombre').value;
    cita.nombre=nombre;
}

function seleccionarFecha() {
    const inputFecha= document.querySelector('#fecha');
    inputFecha.addEventListener('input', function(e){
        const dia = new Date(e.target.value).getUTCDay();//Obtenemos el día de la semana a partir de la fecha seleccionada
        if([6,0].includes(dia)){
            //Si el día es sábado (6) o domingo (0), mostramos una alerta y limpiamos el campo de fecha
            e.target.value='';//Limpiamos el campo de fecha
            mostrarAlerta('Fines de semana no permitidos', 'error','.formulario');
        }else{
            cita.fecha=e.target.value;//Agregamos la fecha seleccionada al objeto cita
        }
    });
}

function seleccionarHora() {
    const inputHora= document.querySelector('#hora');
    inputHora.addEventListener('input', function(e){
        const horaCita = e.target.value;
        const hora = parseInt(horaCita.split(':')[0]);//Obtenemos la hora a partir de la hora seleccionada
        if(hora < 10 || hora > 18){
            e.target.value='';//Limpiamos el campo de hora
            mostrarAlerta('Hora no válida, debe ser entre 10:00 y 18:00', 'error','.formulario');
        }else{
            cita.hora=horaCita;//Agregamos la hora seleccionada al objeto cita
        }
    });
}

function mostrarAlerta(mensaje, tipo,elemento,desaparece = true) {
    const alertaPrevisa = document.querySelector('.alerta')

    if(alertaPrevisa){
        alertaPrevisa.remove();
    }
    
    const alerta = document.createElement('DIV');
    alerta.textContent = mensaje;
    alerta.classList.add('alerta');
    alerta.classList.add(tipo);

    const referencia=document.querySelector(elemento);
    referencia.appendChild(alerta);
    if(desaparece){
        setTimeout(() => {
            alerta.remove();
        }, 3000);
    }
}

function mostrarResumen() {
    const resumen = document.querySelector('.contenido-resumen');
    //Limpiar el contenido de resumen
    while(resumen.firstChild){
        resumen.removeChild(resumen.firstChild);
    }
    if(Object.values(cita).includes('')|| cita.servicios.length === 0){
        mostrarAlerta('Faltan datos de la cita, revise el paso 1 y 2', 'error','.contenido-resumen',false);
        return;
    }
    const {nombre, fecha, hora, servicios} = cita;

    //Formatear la fecha a español
    const fechaObj = new Date(fecha);
    const mes=fechaObj.getMonth();
    const dia=fechaObj.getDate() + 2;//Agregamos 2 días a la fecha seleccionada para mostrarla en el resumen, ya que la fecha seleccionada se muestra un día antes en el resumen debido a la diferencia horaria entre el cliente y el servidor
    const year=fechaObj.getFullYear();

    const opciones={weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'};//Opciones para formatear la fecha a español
    const fechaUTC = new Date(Date.UTC(year, mes, dia));
    const fechaFormateada=fechaUTC.toLocaleDateString('es-MX',opciones);


    const headingServicios = document.createElement('H3');
    headingServicios.textContent = 'Servicios Seleccionados';
    resumen.appendChild(headingServicios);

    servicios.forEach(servicio => {
        const {id,nombre,precio} = servicio;
        const contenedorServicio = document.createElement('DIV');
        contenedorServicio.classList.add('contenedor-servicio');

        const textoServicio = document.createElement('P');
        textoServicio.textContent = nombre;

        const precioServicio = document.createElement('P');
        precioServicio.innerHTML = `<span>Precio:</span> $${precio}`;

        contenedorServicio.appendChild(textoServicio);
        contenedorServicio.appendChild(precioServicio);

        resumen.appendChild(contenedorServicio);//Agregamos el contenedor del servicio al resumen
    });

    //Agregamos el heading de servicios al resumen
    const headingCita = document.createElement('H3');
    headingCita.textContent = 'Resumen de la Cita';
    resumen.appendChild(headingCita);

    //Mostrar el resumen de la cita
    //Formatear el div de resumen
    const nombreCliente = document.createElement('P');
    nombreCliente.innerHTML = `<span>Nombre:</span> ${nombre}`;

    const fechaCliente = document.createElement('P');
    fechaCliente.innerHTML = `<span>Fecha:</span> ${fechaFormateada}`;

    const horaCliente = document.createElement('P');
    horaCliente.innerHTML = `<span>Hora:</span> ${hora} Horas`;

    //Boton para crear una cita
    const botonReservar = document.createElement('BUTTON');
    botonReservar.classList.add('boton');
    botonReservar.textContent = 'Reservar Cita';
    botonReservar.onclick = reservarCita;
    
    resumen.appendChild(nombreCliente);
    resumen.appendChild(fechaCliente);
    resumen.appendChild(horaCliente);
    resumen.appendChild(botonReservar);
}

async function reservarCita() {
    const {id, fecha, hora, servicios} = cita;
    const idServicios= servicios.map(servicio=>servicio.id);//Obtenemos un array con los id de los servicios seleccionados
    const datos=new FormData();//Creamos un objeto FormData para enviar los datos de la cita al servidor
    datos.append('fecha', fecha);
    datos.append('hora', hora);
    datos.append('usuarioId', id);
    datos.append('servicios',idServicios);

    try {
        //Peticion hacia la api
        const url = `${location.origin}/api/citas`;//url de la API de PHP para crear una cita
        const respuesta=await fetch(url, {
            method: 'POST', 
            body: datos //Son los datos ya que fetch no sabe que datos se tiene 
        });
        const resultado = await respuesta.json();
        console.log(resultado.resultado);
        
        if(resultado.resultado){//Se esta poniendo alertas con sweetalert2
            Swal.fire({
            icon: "success",
            title: "Cita Reservada",
            text: "Su cita ha sido reservada exitosamente!",
            button: "OK"
            }).then(()=>{
                setTimeout(()=>{
                window.location.reload();//Recargamos la página para mostrar el formulario vacío y el resumen actualizado
                },3000)
            });
        }
    } catch (error) {
        Swal.fire({
        icon: "error",
        title: "Error",
        text: "Hubo un error al reservar la cita"
        });
    }

    //console.log([...datos]); //Mostramos los datos del FormData en la consola para verificar que se están enviando correctamente
}