const express = require('express');
const route = express.Router();
const { Post, Users } = require('../models');

// GET all
route.get('/', async (req, res) => {
  try {
    const data = await Post.findAll({
      include: [{ model: Users, as: 'user' }]
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


route.get('/:id', async (req, res) => {
  try {
    const data = await Post.findByPk(req.params.id, {
      include: [{ model: Users, as: 'user' }]
    });

    if (data) res.json(data);
    else res.status(404).json({ message: 'Not found' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE
route.post('/', async (req, res) => {
    try {
        const newData = await Post.create(req.body);
        res.status(201).json(newData);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// UPDATE
route.put('/:id', async (req, res) => {
    try {
        const [updated] = await Post.update(req.body, {
            where: { id: req.params.id }
        });

        if (updated) {
            const data = await Post.findByPk(req.params.id);
            res.json(data);
        } else {
            res.status(404).json({ error: 'Not Found' });
        }

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE
route.delete('/:id', async (req, res) => {
    try {
        const deleted = await Post.destroy({
            where: { id: req.params.id }
        });

        if (deleted) res.status(204).send();
        else res.status(404).json({ message: 'Not Found' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = route;
