function loadHTML(url, elementId) {
    fetch(url) //solicita el archivo html, descarga un archivo desde una direccion
        .then(response => response.text()) // Convierte la respuesta a texto
        .then(html => {
            document.getElementById(elementId).innerHTML = html; // Inyecta el HTML en el contenedor
        })
        .catch(err => console.error("Error al cargar el archivo:", err));
}

// Llama a la funcion para cada parte que quieres incluir
loadHTML('header.html', 'header-placeholder');
loadHTML('footer.html', 'footer-placeholder');