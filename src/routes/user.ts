import { Router, Request, Response } from "express";
import firebaseClient from "../auth/firebase";
import { validateData } from "../middleware/validationMiddleware";
import { userRegistrationSchema } from "../schemas/userSchemas";
// Si quieres tipado del body:
import { z } from "zod";

export const router = Router();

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
