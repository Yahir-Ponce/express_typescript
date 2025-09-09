import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Express API with Swagger',
            version: '1.0.0',
            description: 'A simple CRUD API application made with Express and documented with Swagger',
        },
        server: [{url: 'http://localhost:3000'}],
        components: {
            securitySchemes: {
                bearerAuth: {           // 👈 nombre del esquema
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
                },
            },
        },
    },
    apis: ["./src/**/*.ts"]
});