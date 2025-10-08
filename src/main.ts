import Fastify from "fastify";
import { app } from "./app/app";
import fastifyCors from "@fastify/cors";
import FastifyJWT from "@fastify/jwt";
import "dotenv/config";

const host = process.env.HOST ?? "0.0.0.0";
const port = process.env.PORT ? Number(process.env.PORT) : 4059;

// Instantiate Fastify with some config
const server = Fastify({
  logger: true,
});

// Register your application as a normal plugin.
server.register(app);
server.register(fastifyCors, {
  // origin: 'http://34.85.55.208:3000', // Allow this origin
  methods: "*", // Allow POST and OPTIONS methods
  allowedHeaders: "*", // Allow Content-Type header
});
server.register(FastifyJWT, {
  secret: "marillion",
});

// Start listening.
server.listen({ port, host }, (err) => {
  if (err) {
    server.log.error(err);

    process.exit(1);
  } else {
    console.log(`[ ready ] http://${host}:${port}`);
    console.log(server.printRoutes());
  }
});
