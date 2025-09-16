// src/app.js (Modificado para incluir los componentes)

const express = require("express");
const app = express();
const { connectDB, sequelize } = require("./config/db");
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

app.use(express.json());
const productRoutes = require("./routes/productRoutes");
app.use("/producto", productRoutes);

// Configuración de Swagger
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de productos ',
      version: '1.0.0',
      description: 'Documentación de la API para la gestión de usuarios.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo'
      },
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'ID del usuario',
            },
            nombre: {
              type: 'string',
              description: 'Nombre del usuario',
            },
            email: {
              type: 'string',
              description: 'Email del usuario',
            },
            telefono: {
              type: 'string',
              description: 'Teléfono del usuario',
            },
          },
        },
      },
    },
  },
  apis: ['./routes/*.js'],
};


const specs = swaggerJsdoc(options);

console.log('Paths detectados:', Object.keys(specs.paths || {}));

module.exports = (app)=>{
    app.get('/swagger-json', (req,res)=>{ res.json(specs)})
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs))
}


const swaggerSpec = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

sequelize.sync()
  .then(() => {
    connectDB().then(() => {
      app.listen(3000, () => {
        console.log("Servidor corriendo en http://localhost:3000");
      });
    });
  })
  .catch(error => {
    console.error("Error al sincronizar modelos o conectar la base de datos:", error);
    process.exit(1);
  });