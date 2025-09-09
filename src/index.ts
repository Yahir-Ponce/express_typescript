import express, { Request, Response } from "express";
import { router } from "./routes/user";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger";

// Create a new express application instance
const app = express();
app.use(express.json());

/**
 * @openapi
 * /:
 *   get:
 *     summary: Endpoint de bienvenida
 *     tags: [Root]
 *     responses:
 *       200:
 *         description: Respuesta OK con mensaje de bienvenida
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Welcome to the Express + TypeScript Server!
 */
app.get("/", (req: Request, res: Response) => {
  res.status(201).json({ message: "Welcome to the Express + TypeScript Server!" });
});

app.use("/users", router);



// Start the Express server
const port = process.env.PORT || 3000;
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/openapi.json", (_req, res) => res.json(swaggerSpec));
app.listen(port, () => {
    console.log(`The server is running at http://localhost:${port}`);
});