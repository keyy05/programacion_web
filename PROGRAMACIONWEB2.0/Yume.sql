CREATE TABLE CLIENTE (
    cliente_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefono VARCHAR(20)
);

CREATE TABLE SERVICIO (
    servicio_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_servicio VARCHAR(100) NOT NULL,
    descripcion TEXT,
    costo_base DECIMAL(10, 2)
);

CREATE TABLE SOLICITUD (
    solicitud_id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    tipo_evento VARCHAR(50),
    fecha_evento DATE,
    mensaje TEXT NOT NULL,
    fecha_recepcion DATETIME NOT NULL,
    estado VARCHAR(20) DEFAULT 'Pendiente',
    
    FOREIGN KEY (cliente_id) REFERENCES CLIENTE(cliente_id)
);

CREATE TABLE SOLICITUD_HAS_SERVICIO (
    solicitud_id INT NOT NULL,
    servicio_id INT NOT NULL,
    cantidad INT DEFAULT 1,
    precio_acordado DECIMAL(10, 2),

    PRIMARY KEY (solicitud_id, servicio_id),
    
    FOREIGN KEY (solicitud_id) REFERENCES SOLICITUD(solicitud_id),
    FOREIGN KEY (servicio_id) REFERENCES SERVICIO(servicio_id)
);

CREATE TABLE POLITICA (
    politica_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_politica VARCHAR(100) NOT NULL,
    texto_completo TEXT NOT NULL,
    fecha_vigencia DATE NOT NULL
);

ALTER TABLE SOLICITUD
ADD COLUMN motivo_no_contrato VARCHAR(255),
ADD COLUMN politica_id INT;

ALTER TABLE SOLICITUD
ADD CONSTRAINT FK_SolicitudPolitica
FOREIGN KEY (politica_id) REFERENCES POLITICA(politica_id);

ALTER TABLE SOLICITUD_HAS_SERVICIO
ADD COLUMN monto_anticipo DECIMAL(10, 2),
ADD COLUMN estado_anticipo VARCHAR(20) DEFAULT 'Pendiente';
