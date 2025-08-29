/**
 * @swagger
 * tags:
 *   - name: TypePersonnel
 *     description: Gestion des types de personnel
 * /api/typepersonnels:
 *   get:
 *     summary: Récupère tous les types de personnel
 *     tags: [TypePersonnel]
 *     responses:
 *       200:
 *         description: Liste des types de personnel
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TypePersonnel'
 *   post:
 *     summary: Crée un nouveau type de personnel
 *     tags: [TypePersonnel]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TypePersonnel'
 *     responses:
 *       201:
 *         description: Type de personnel créé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TypePersonnel'
 * /api/typepersonnels/{id}:
 *   get:
 *     summary: Récupère un type de personnel par ID
 *     tags: [TypePersonnel]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du type de personnel
 *     responses:
 *       200:
 *         description: Type de personnel trouvé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TypePersonnel'
 *   put:
 *     summary: Met à jour un type de personnel existant
 *     tags: [TypePersonnel]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du type de personnel
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TypePersonnel'
 *     responses:
 *       200:
 *         description: Type de personnel mis à jour avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TypePersonnel'
 *   delete:
 *     summary: Supprime un type de personnel
 *     tags: [TypePersonnel]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du type de personnel
 *     responses:
 *       204:
 *         description: Type de personnel supprimé avec succès (aucun contenu retourné) 
 *       404:
 *         description: Type de personnel non trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Type de personnel non trouvé
 *       500:
 *         description: Erreur lors de la suppression du type de personnel
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     TypePersonnel:
 *       type: object
 *       required:
 *         - type
 *       properties:
 *         id_type_personnel:
 *           type: string
 *           format: uuid
 *           readOnly: true
 *           description: Identifiant unique du type de personnel
 *         type:
 *           type: string
 *           description: Type de personnel (par exemple, "Enseignant", "Administrateur", "Secr tariat", etc.)
 *         description:
 *           type: string
 *           description: Description du type de personnel
 *       example:
 *         id_type_personnel: 123e4567-e89b-12d3-a456-426614174000
 *         type: Enseignant
 *         description: Ce type de personnel est destin  aux enseignants. 
 */

import express from 'express';
import { getAllTypePersonnel, getTypePersonnelById, updateTypePersonnel, deleteTypePersonnel, createTypePersonnel } from '../controllers/typePersonnelController.js';
    const router = express.Router();

router.route("/api/typepersonnels")
    .get(getAllTypePersonnel)
    .post(createTypePersonnel);
router.route("/api/typepersonnels/:id")
    .get(getTypePersonnelById)
    .put(updateTypePersonnel)
    .delete(deleteTypePersonnel);

const typePersonnelRoutes = router;
export default typePersonnelRoutes;
