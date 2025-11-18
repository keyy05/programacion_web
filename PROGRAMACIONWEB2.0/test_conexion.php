<?php
// test_conexion.php - Archivo para probar la conexión a la base de datos

require_once 'config.php';

echo "<h2>🔍 Prueba de Conexión a Base de Datos</h2>";
echo "<hr>";

// Intentar conectar
$conn = getDBConnection();

if ($conn) {
    echo " <strong>¡Conexión exitosa a la base de datos!</strong><br><br>";

    // Mostrar información de la conexión
    echo "<strong>Información de la conexión:</strong><br>";
    echo "- Servidor: " . DB_HOST . "<br>";
    echo "- Usuario: " . DB_USER . "<br>";
    echo "- Base de datos: " . DB_NAME . "<br>";
    echo "- Charset: " . $conn->character_set_name() . "<br><br>";

    // Verificar tablas
    echo " <strong>Tablas en la base de datos:</strong><br>";
    $result = $conn->query("SHOW TABLES");

    if ($result->num_rows > 0) {
        echo "<ul>";
        while ($row = $result->fetch_array()) {
            echo "<li>" . $row[0] . "</li>";
        }
        echo "</ul>";
    } else {
        echo "⚠️ No se encontraron tablas. Asegúrate de importar Yume.sql<br>";
    }

    // Cerrar conexión
    closeDBConnection($conn);

    echo "<br><strong>Todo está configurado correctamente!</strong><br>";
    echo "<p style='color: green;'>Puedes eliminar este archivo (test_conexion.php) cuando termines de probar.</p>";

} else {
    echo "<strong>Error de conexión a la base de datos</strong><br><br>";
    echo "<strong>Posibles soluciones:</strong><br>";
    echo "<ol>";
    echo "<li>Verifica que MySQL esté corriendo (inicia XAMPP/WAMP)</li>";
    echo "<li>Revisa las credenciales en config.php:";
    echo "<ul>";
    echo "<li>DB_HOST: " . DB_HOST . "</li>";
    echo "<li>DB_USER: " . DB_USER . "</li>";
    echo "<li>DB_NAME: " . DB_NAME . "</li>";
    echo "</ul></li>";
    echo "<li>Asegúrate de que la base de datos '" . DB_NAME . "' existe</li>";
    echo "<li>Verifica que el usuario tenga permisos</li>";
    echo "</ol>";
}
?>

<style>
    body {
        font-family: Arial, sans-serif;
        max-width: 800px;
        margin: 50px auto;
        padding: 20px;
        background-color: #f5f5f5;
    }
    h2 {
        color: #333;
    }
    ul, ol {
        line-height: 1.8;
    }
</style>
