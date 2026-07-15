import Fastify from "fastify";

export function buildApp() {
    const app = Fastify({
        logger: true,
    });

    app.get("/", async () => {
        return {
            message: "Hello from Fastify",
        };
    });

    app.get("/health", async () => {
        return {
            status: "ok",
            environment: process.env.NODE_ENV,
            timestamp: new Date().toISOString(),
        };
    });

    return app;
}
