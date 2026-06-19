INSERT INTO persona (
    nombre,
    apellido_paterno,
    apellido_materno,
    curp,
    rfc,
    fecha_nacimiento,
    correo_electronico,
    telefono
) VALUES
('Ana', 'Garcia', 'Lopez', 'GALA900101MDFRPN01', 'GALA900101AB1', '1990-01-01', 'ana.garcia@example.com', '5551234567'),
('Carlos', 'Hernandez', 'Ruiz', 'HERC850505HDFRZR02', 'HERC850505CD2', '1985-05-05', 'carlos.hernandez@example.com', '5559876543')
ON CONFLICT (curp) DO NOTHING;

INSERT INTO domicilio (
    calle,
    numero_exterior,
    numero_interior,
    colonia,
    codigo_postal,
    municipio,
    estado,
    persona_id
)
SELECT 'Av. Reforma', '100', '2A', 'Centro', '06000', 'Cuauhtemoc', 'Ciudad de Mexico', p.id
FROM persona p
WHERE p.curp = 'GALA900101MDFRPN01'
AND NOT EXISTS (
    SELECT 1
    FROM domicilio d
    WHERE d.persona_id = p.id
      AND d.calle = 'Av. Reforma'
      AND d.numero_exterior = '100'
);

INSERT INTO domicilio (
    calle,
    numero_exterior,
    numero_interior,
    colonia,
    codigo_postal,
    municipio,
    estado,
    persona_id
)
SELECT 'Calle Norte', '45', NULL, 'Industrial', '64000', 'Monterrey', 'Nuevo Leon', p.id
FROM persona p
WHERE p.curp = 'HERC850505HDFRZR02'
AND NOT EXISTS (
    SELECT 1
    FROM domicilio d
    WHERE d.persona_id = p.id
      AND d.calle = 'Calle Norte'
      AND d.numero_exterior = '45'
);
