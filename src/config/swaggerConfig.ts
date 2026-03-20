import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

// Configuration used to generate the OpenAPI (Swagger) documentation
const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Resource Library API",
            version: "1.0.0",
            description: "API for managing educational resources on a learning platform.",
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3000}/api/v1`,
                description: "Local development server",
            },
        ],
    },
    // Files where Swagger will look for route documentation
    apis: ["./src/api/v1/routes/*.ts", "./src/app.ts"],
};

/**
 * Creates the Swagger specification from JSDoc comments.
 *
 * This reads all annotated routes and builds the API
 * documentation in OpenAPI format.
 */
export const generateSwaggerSpec = (): object => {
    return swaggerJsdoc(swaggerOptions);
};

/**
 * Sets up Swagger UI for the app.
 *
 * This allows you to view and test API endpoints
 * through a browser at /api-docs.
 */
const setupSwagger = (app: Express): void => {
    const specs = generateSwaggerSpec();
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
};

export default setupSwagger;