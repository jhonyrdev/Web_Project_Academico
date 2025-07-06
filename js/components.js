// Función para cargar contenido HTML en un contenedor específico
export async function loadHTML(elementId, url, callback) {
    fetch(url)
        .then(response => response.text())
        .then(data => {
            document.getElementById(elementId).innerHTML = data;
        if (callback) callback();
        })
        .catch(error => console.error('Error al cargar el archivo:', error));
}