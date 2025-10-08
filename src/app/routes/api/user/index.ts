import { FastifyInstance } from "fastify";
import { getPrisma } from "../../../clients/DBClient";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { decryptIbanOAEP } from "../../../../utils/crypto";

export default async function (fastify: FastifyInstance) {
  const prisma = getPrisma();

  fastify.post("/register", async (req, reply) => {
    const { email, password, name, iban } = req.body as any;

    if (!email || !password || !name || !iban) {
      return reply
        .status(400)
        .send({ error: "Email, password, name and IBAN are required" });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return reply.status(400).send({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        iban,
      },
    });

    console.log("new user", newUser);

    return reply.send({
      message: "User registered successfully",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        iban: newUser.iban,
        createdAt: newUser.createdAt,
      },
    });
  });

  fastify.post("/login", async (req, reply) => {
    const { email, password } = req.body as any;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return reply.status(401).send({ error: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password || "");

    if (!isPasswordValid) {
      return reply.status(401).send({ error: "Invalid credentials" });
    }

    // decrypt IBAN before returning
    let plainIban = "";
    try {
      plainIban = decryptIbanOAEP(user.iban);
    } catch (err) {
      console.error("IBAN decryption failed:", err);
      return reply.status(500).send({ error: "IBAN decryption failed" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "2h" }
    );

    return reply.send({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        iban: plainIban,
        lastLoggedIn: user.lastLoggedIn,
        createdAt: user.createdAt,
      },
    });
  });
}
