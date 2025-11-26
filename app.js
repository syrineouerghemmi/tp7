// app.js
const express = require('express');
const bodyParser = require('body-parser');
require('./database');                    // Connexion à MongoDB
const Livre = require('./models/Livre');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());

// CREATE - Ajouter un livre
app.post('/livres', async (req, res) => {
  try {
    const livre = new Livre(req.body);
    await livre.save();
    res.status(201).json({ message: 'Livre ajouté avec succès', livre });
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de l\'ajout', error: err.message });
  }
});

// READ - Tous les livres
app.get('/livres', async (req, res) => {
  try {
    const livres = await Livre.find();
    res.status(200).json(livres);
  } catch (err) {
    res.status(500).json({ message: 'Erreur de récupération', error: err.message });
  }
});

// UPDATE - Modifier un livre
app.put('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json({ message: 'Livre mis à jour', livre });
  } catch (err) {
    res.status(500).json({ message: 'Erreur mise à jour', error: err.message });
  }
});

// DELETE - Supprimer un livre
app.delete('/livres/:id', async (req, res) => {
  try {
    const livre = await Livre.findByIdAndDelete(req.params.id);
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json({ message: 'Livre supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur suppression', error: err.message });
  }
});

// Démarrage du serveur
app.listen(port, () => {
  console.log(`API Bibliothèque démarrée → http://localhost:${port}`);
  console.log(`Teste avec Postman ou ton navigateur : GET http://localhost:3000/livres`);
});