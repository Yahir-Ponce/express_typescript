import { Router, Request, Response } from "express";
import firebaseClient from "../auth/firebase";
import { validateData } from "../middleware/validationMiddleware";
import { userRegistrationSchema } from "../schemas/userSchemas";
// Si quieres tipado del body:
import { z } from "zod";

export const router = Router();

/**
 * @openapi
 * /test:
 *   post:
 *     summary: Crea un usuario en Firebase Auth y guarda su metadata en Firestore
 *     tags:
 *       - Users
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, email, password]
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *                 minLength: 6
 *     responses:
 *       201:
 *         description: Usuario creado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string }
 *                 uid:     { type: string }
 *                 email:   { type: string, format: email }
 *       400:
 *         description: Faltan campos requeridos
 *       500:
 *         description: Error interno
 */
router.post(
  "/test",
  validateData(userRegistrationSchema),
  async (req: Request, res: Response) => {
		const authToken = req.get("Authorization");
		if (!authToken) {
			return res.status(401).json({ message: "No token provided" });
		}
    const { username, email, password } = req.body as z.infer<typeof userRegistrationSchema>;

    try {
      const user = await firebaseClient.auth.createUser({ email, password });
      await firebaseClient.firestore.collection("users").doc(user.uid).set({
				username,
        email,
        createdAt: new Date().toISOString(),
      });

      return res.status(201).json({
        message: "User created successfully",
        uid: user.uid,
        email,
      });
    } catch (error) {
      console.error("Error adding document: ", error);
      return res.status(500).json({ message: "Internal error" });
    }
  }
);
