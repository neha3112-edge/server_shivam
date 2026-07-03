require("dotenv").config();

const fastify = require("fastify")({
    logger: true
});

const connectDB = require("./config/db");

// Connect Database
connectDB();

const startServer = async () => {
    try {

        // Swagger Registration
        await fastify.register(require("@fastify/swagger"), {
            swagger: {
                info: {
                    title: "University Listing API",
                    description: "API Documentation",
                    version: "1.0.0"
                },
                host: `localhost:${process.env.PORT}`,
                schemes: ["http"],
                consumes: ["application/json"],
                produces: ["application/json"]
            }
        });

        // Swagger UI Registration
        await fastify.register(require("@fastify/swagger-ui"), {
            routePrefix: "/docs",
            uiConfig: {
                docExpansion: "list",
                deepLinking: false
            }
        });

        // Test Route
        fastify.get("/", async (request, reply) => {
            return {
                message: "Server is running successfully 🚀"
            };
        });

        // Start Server
        await fastify.listen({
            port: process.env.PORT,
            host: "0.0.0.0"
        });

        console.log(
            `🚀 Server Running: http://localhost:${process.env.PORT}`
        );
        console.log(
            `📄 Swagger Docs: http://localhost:${process.env.PORT}/docs`
        );

    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

startServer();