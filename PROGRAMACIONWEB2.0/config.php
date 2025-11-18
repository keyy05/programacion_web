<?php
// config.php - Archivo de configuración de la base de datos

// Configuración de la base de datos
define('DB_HOST', 'localhost');      // Servidor de base de datos
define('DB_USER', 'root');           // Usuario de MySQL
define('DB_PASS', '');               // Contraseña de MySQL (déjala vacía si usas XAMPP/WAMP por defecto)
define('DB_NAME', 'yume_events');    // Nombre de tu base de datos

// Configuración de zona horaria
date_default_timezone_set('America/Mexico_City');

// Función para conectar a la base de datos
function getDBConnection() {
    try {
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

        // Verificar conexión
        if ($conn->connect_error) {
            throw new Exception("Error de conexión: " . $conn->connect_error);
        }

        // Establecer charset UTF-8
        $conn->set_charset("utf8mb4");

        return $conn;
    } catch (Exception $e) {
        // Log del error (en producción, guardar en archivo de log)
        error_log($e->getMessage());
        return null;
    }
}

// Función para cerrar la conexión
function closeDBConnection($conn) {
    if ($conn) {
        $conn->close();
    }
}
?>