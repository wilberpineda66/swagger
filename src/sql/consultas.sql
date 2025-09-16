CREATE DATABASE supermercado;
USE supermercado;

CREATE TABLE producto(
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
) ENGINE=InnoDB;


INSERT INTO producto (nombre, descripcion, precio, stock) VALUES
('Manzana', 'Manzana roja fresca', 0.50, 100),
('Banana', 'Banana amarilla madura', 0.30, 150),
('Leche', 'Leche entera 1L', 1.20, 50),
('Pan', 'Pan integral fresco', 1.00, 80),
('Huevos', 'Caja de 12 huevos', 2.50, 60);

SELECT * FROM producto;

