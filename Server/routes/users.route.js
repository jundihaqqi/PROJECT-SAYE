const express = require('express');
const route = express.Router();
const { Users, Post } = require('../models'); // FIX: Post huruf besar

// GET ALL
route.get('/', async (req, res) => {
    try {
        const data = await Users.findAll({
            include: [
                {
                    model: Post,
                    as: 'posts'   // FIX: harus sama dengan model
                }
            ]
        });
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Gagal mendapatkan data Users' });
    }
});

// GET BY ID
route.get('/:id', async (req, res) => {
    try {
        const data = await Users.findByPk(req.params.id, {
            include: [{
                model: Post,
                as: 'posts'
            }]
        });

        if (data) res.json(data);
        else res.status(404).json({ message: 'Data Users tidak ditemukan' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Gagal mendapatkan data Users' });
    }
});

// CREATE
route.post('/', async (req, res) => {
    try {
        const newData = await Users.create(req.body);
        res.status(201).json(newData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// UPDATE
route.put('/:id', async (req, res) => {
    try {
        const [updated] = await Users.update(req.body, {
            where: { id: req.params.id }
        });

        if (updated) {
            const data = await Users.findByPk(req.params.id, {
                include: [{
                    model: Post,
                    as: 'posts'
                }]
            });
            res.json(data);
        } else {
            res.status(404).json({ message: 'Data Users tidak ditemukan' });
        }
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: error.message });
    }
});

// DELETE
route.delete('/:id', async (req, res) => {
    try {
        const deleted = await Users.destroy({
            where: { id: req.params.id }
        });

        if (deleted) res.status(204).send();
        else res.status(404).json({ message: 'Data Users tidak ditemukan' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Gagal menghapus data Users' });
    }
});

module.exports = route;
