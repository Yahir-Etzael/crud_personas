CREATE TABLE IF NOT EXISTS persona (
    id BIGSERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido_paterno VARCHAR(100) NOT NULL,
    apellido_materno VARCHAR(100),
    curp VARCHAR(18) NOT NULL UNIQUE,
    rfc VARCHAR(13) NOT NULL UNIQUE,
    fecha_nacimiento DATE NOT NULL,
    correo_electronico VARCHAR(150) NOT NULL,
    telefono VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS domicilio (
    id BIGSERIAL PRIMARY KEY,
    calle VARCHAR(150) NOT NULL,
    numero_exterior VARCHAR(20) NOT NULL,
    numero_interior VARCHAR(20),
    colonia VARCHAR(120) NOT NULL,
    codigo_postal VARCHAR(10) NOT NULL,
    municipio VARCHAR(120) NOT NULL,
    estado VARCHAR(120) NOT NULL,
    persona_id BIGINT NOT NULL,
    CONSTRAINT fk_domicilio_persona
        FOREIGN KEY (persona_id)
        REFERENCES persona(id)
        ON DELETE CASCADE
);
