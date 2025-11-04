const { Router } = require('express');
const { crearUsuario, obtenerUsuarios, actualizarUsuario, eliminarUsuario } = require('../controllers/usuarios');

const router = Router();
/**
 * @swagger
 * /api/usuarios:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario creado
 */
router.post('/', crearUsuario);
/**
 * @swagger
 * /api/usuarios:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de usuarios
 */
router.get('/', obtenerUsuarios);
/**
 * @swagger
 * /api/usuarios:
 *  put:
 *      summary: actualiza los datos de un usuario
 *      tags: [Usuarios]
 */
router.put('/:id', actualizarUsuario);
/**
 * @swagger
 * /api/usuarios:
 *  delete:
 *      summary: elimina un usuario
 *      tags: [Usuarios]
 */
router.delete('/:id', eliminarUsuario);

module.exports = router;