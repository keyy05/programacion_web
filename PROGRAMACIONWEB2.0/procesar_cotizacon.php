<?php
// procesar_cotizacion.php - Procesa el formulario de cotización

// Log de debugging
error_log("procesar_cotizacion.php fue llamado");

// Permitir peticiones desde el mismo dominio
header('Content-Type: application/json; charset=utf-8');

// Incluir archivo de configuración
require_once 'config.php';

// Verificar que sea una petición POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido. Usa POST.']);
    error_log("Error: Método no es POST");
    exit;
}

// Obtener datos del POST (JSON)
$json = file_get_contents('php://input');
error_log("Datos recibidos (JSON): " . $json);

$data = json_decode($json, true);

// Validar que los datos llegaron correctamente
if (!$data) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Datos inválidos o JSON mal formado']);
    error_log("Error: JSON inválido");
    exit;
}

// Función para limpiar y validar datos
function limpiarDato($dato) {
    return htmlspecialchars(strip_tags(trim($dato)));
}

// Validar campos obligatorios
$errores = [];

if (empty($data['nombre']) || strlen($data['nombre']) < 3) {
    $errores[] = 'El nombre es obligatorio y debe tener al menos 3 caracteres';
}

if (empty($data['email']) || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errores[] = 'El email es inválido';
}

if (empty($data['telefono']) || !preg_match('/^\d{10}$/', $data['telefono'])) {
    $errores[] = 'El teléfono debe tener 10 dígitos';
}

if (empty($data['tipoEvento'])) {
    $errores[] = 'Debe seleccionar un tipo de evento';
}

if (empty($data['fechaEvento'])) {
    $errores[] = 'La fecha del evento es obligatoria';
}

// Si hay errores, devolver respuesta
if (!empty($errores)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Errores de validación',
        'errores' => $errores
    ]);
    error_log("Errores de validación: " . implode(", ", $errores));
    exit;
}

// Limpiar datos
$nombre = limpiarDato($data['nombre']);
$email = limpiarDato($data['email']);
$telefono = limpiarDato($data['telefono']);
$tipoEvento = limpiarDato($data['tipoEvento']);
$fechaEvento = limpiarDato($data['fechaEvento']);
$invitados = !empty($data['invitados']) ? intval($data['invitados']) : null;
$presupuesto = !empty($data['presupuesto']) ? limpiarDato($data['presupuesto']) : null;
$detalles = !empty($data['detalles']) ? limpiarDato($data['detalles']) : '';

// Conectar a la base de datos
$conn = getDBConnection();

if (!$conn) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al conectar con la base de datos. Verifica que MySQL esté corriendo.'
    ]);
    error_log("Error: No se pudo conectar a la base de datos");
    exit;
}

error_log("Conexión a BD exitosa");

// Iniciar transacción
$conn->begin_transaction();

try {
    // 1. Verificar si el cliente ya existe (por email)
    $stmt = $conn->prepare("SELECT cliente_id FROM CLIENTE WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        // Cliente existe, obtener su ID
        $row = $result->fetch_assoc();
        $cliente_id = $row['cliente_id'];

        error_log("Cliente existente encontrado: ID " . $cliente_id);

        // Actualizar teléfono si cambió
        $stmt = $conn->prepare("UPDATE CLIENTE SET nombre = ?, telefono = ? WHERE cliente_id = ?");
        $stmt->bind_param("ssi", $nombre, $telefono, $cliente_id);
        $stmt->execute();

        error_log("Cliente actualizado");
    } else {
        // Cliente nuevo, insertarlo
        $stmt = $conn->prepare("INSERT INTO CLIENTE (nombre, email, telefono) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $nombre, $email, $telefono);
        $stmt->execute();
        $cliente_id = $conn->insert_id;

        error_log("Cliente nuevo creado: ID " . $cliente_id);
    }

    // 2. Construir el mensaje con todos los detalles
    $mensaje = "Solicitud de cotización:\n\n";
    $mensaje .= "Tipo de evento: " . $tipoEvento . "\n";
    $mensaje .= "Fecha del evento: " . $fechaEvento . "\n";

    if ($invitados) {
        $mensaje .= "Número de invitados: " . $invitados . "\n";
    }

    if ($presupuesto) {
        $mensaje .= "Presupuesto estimado: " . $presupuesto . "\n";
    }

    if (!empty($detalles)) {
        $mensaje .= "\nDetalles adicionales:\n" . $detalles;
    }

    // 3. Insertar la solicitud
    $fecha_recepcion = date('Y-m-d H:i:s');
    $estado = 'Pendiente';

    $stmt = $conn->prepare("
        INSERT INTO SOLICITUD 
        (cliente_id, tipo_evento, fecha_evento, mensaje, fecha_recepcion, estado) 
        VALUES (?, ?, ?, ?, ?, ?)
    ");
    $stmt->bind_param("isssss", $cliente_id, $tipoEvento, $fechaEvento, $mensaje, $fecha_recepcion, $estado);
    $stmt->execute();
    $solicitud_id = $conn->insert_id;

    error_log("Solicitud creada: ID " . $solicitud_id);

    // Confirmar transacción
    $conn->commit();

    // Respuesta exitosa
    echo json_encode([
        'success' => true,
        'message' => '¡Cotización enviada exitosamente! Nos pondremos en contacto contigo pronto.',
        'solicitud_id' => $solicitud_id
    ]);

    error_log("¡Éxito! Cotización procesada correctamente");

} catch (Exception $e) {
    // Revertir transacción en caso de error
    $conn->rollback();

    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al procesar la solicitud: ' . $e->getMessage()
    ]);

    error_log("Error en transacción: " . $e->getMessage());
}

// Cerrar conexión
$stmt->close();
closeDBConnection($conn);
?>
