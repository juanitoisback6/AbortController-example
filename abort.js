 

const btnCargar = document.getElementById('btn-cargar');
const btnCancelar = document.getElementById('btn-cancelar');
const estado = document.getElementById('estado');
 
let miControlador; 

btnCargar.addEventListener('click', async () => {
 
    miControlador = new AbortController();
     
    const señal = miControlador.signal;

    estado.textContent = "Cargando datos pesados...";

    try {
        // Usamos una API real que simula un retraso de 3 segundos
        const respuesta = await fetch('https://httpbin.org/delay/3', {
           
 signal: señal});
        
        const datos = await respuesta.json();
        estado.textContent = "¡Datos cargados con éxito!";
        console.log(datos);

    } catch (error) {
     
        if (error.name === 'AbortError') {
            estado.textContent = "La petición fue cancelada por el usuario.";
            console.log("Fetch abortado.");
        } else {
            estado.textContent = "Ocurrió un error en la red.";
            console.error(error);
        }
    }
});

btnCancelar.addEventListener('click', () => {
 
          if(miControlador){
                    miControlador.abort();
          }
    
});