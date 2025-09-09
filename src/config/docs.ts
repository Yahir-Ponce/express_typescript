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

/**
 * @openapi
 * components:
 *   schemas:
 *     UserRegistration:
 *       type: object
 *       required: [username, email, password]
 *       properties:
 *         username: { type: string, minLength: 3, maxLength: 30 }
 *         email:    { type: string, format: email }
 *         password: { type: string, minLength: 6 }
 */

