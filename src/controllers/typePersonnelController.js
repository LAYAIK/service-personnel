import db from '../models/index.js';
const { TypePersonnel } = db;

export const getAllTypePersonnel = async (req, res) => {
    try {
        const typePersonnel = await TypePersonnel.findAll();
        if (typePersonnel.length === 0 || !typePersonnel) {
            return res.status(404).json({ message: 'Aucun type de personnel trouvé' });
        }
        res.status(200).json(typePersonnel);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération des types de personnels' });
    }
};

export const getTypePersonnelById = async (req, res) => {
    try {
        const { id } = req.params;
        const typePersonnel = await TypePersonnel.findByPk(id);
        if (!typePersonnel) {
            return res.status(404).json({ message: 'Type de personnel non trouvé' });
        }
        res.status(200).json(typePersonnel);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération du type de personnel' });
    }
};

export const createTypePersonnel = async (req, res) => {
    try {
        const { type, description } = req.body;
        if (!type) {
            return res.status(400).json({ message: 'Tous les champs sont requis' });
        }
        const createdTypePersonnel = await TypePersonnel.create({ type, description });
        res.status(201).json({ message: 'Type de personnel créé avec succès', typePersonnel: createdTypePersonnel });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la création du type de personnel' });
    }
};

export const updateTypePersonnel = async (req, res) => {
    try {
        const { id } = req.params;
        const { type, description } = req.body;
        const typePersonnel = await TypePersonnel.findByPk(id);
        if (!typePersonnel) {
            return res.status(404).json({ message: 'Type de personnel non trouvé' });
        }
        if (type) typePersonnel.type = type;
        if (description) typePersonnel.description = description;
        await typePersonnel.save();
        res.status(200).json({ message: 'Type de personnel mis à jour avec succès', typePersonnel });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la mise à jour du type de personnel' });
    }
};

export const deleteTypePersonnel = async (req, res) => {
    try {
        const { id } = req.params;
        const typePersonnel = await TypePersonnel.findByPk(id);
        if (!typePersonnel) {
            return res.status(404).json({ message: 'Type de personnel non trouvé' });
        }
        await typePersonnel.destroy();
        res.status(200).json({ message: 'Type de personnel supprimé avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la suppression du type de personnel' });
    }
};
