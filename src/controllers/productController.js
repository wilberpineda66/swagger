const Product = require("../models/productModel");

// Obtener todos los productos
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    console.error("Error obteniendo productos:", error);
    res.status(500).send("Error obteniendo productos");
  }
};

// Obtener un producto por ID
exports.getProductById = async (req, res) => {
  const productId = req.params.id;
  try {
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).send("Producto no encontrado");
    }
    res.json(product);
  } catch (error) {
    console.error("Error obteniendo producto:", error);
    res.status(500).send("Error obteniendo producto");
  }
};

// Crear un producto
exports.createProduct = async (req, res) => {
  const { nombre, descripcion, precio, stock } = req.body;
  if (!nombre || !precio || !stock) {
    return res.status(400).send("Nombre, precio y stock son obligatorios");
  }
  try {
    const newProduct = await Product.create({ nombre, descripcion, precio, stock });
    res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error creando producto:", error);
    res.status(500).send("Error creando producto");
  }
};

// Actualizar un producto
exports.updateProduct = async (req, res) => {
  const productId = req.params.id;
  const { nombre, descripcion, precio, stock } = req.body;
  if (!nombre || !precio || !stock) {
    return res.status(400).send("Nombre, precio y stock son obligatorios");
  }
  try {
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).send("Producto no encontrado");
    }
    await product.update({ nombre, descripcion, precio, stock });
    res.json({ message: "Producto actualizado correctamente" });
  } catch (error) {
    console.error("Error actualizando producto:", error);
    res.status(500).send("Error actualizando producto");
  }
};

// Eliminar un producto
exports.deleteProduct = async (req, res) => {
  const productId = req.params.id;
  try {
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).send("Producto no encontrado");
    }
    await product.destroy();
    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("Error eliminando producto:", error);
    res.status(500).send("Error eliminando producto");
  }
};
