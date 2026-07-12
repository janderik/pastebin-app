const express = require('express');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const hljs = require('highlight.js');
const PasteManager = require('./pastes/PasteManager');

const app = express();
const PORT = process.env.PORT || 3000;
const pasteManager = new PasteManager();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/highlight', express.static(path.join(__dirname, '../node_modules/highlight.js')));

app.post('/api/pastes', (req, res) => {
    const { content, title, language, expiry, burnAfterRead } = req.body;
    if (!content) return res.status(400).json({ error: 'Content is required' });

    const paste = pasteManager.create({
        content,
        title: title || 'Untitled',
        language: language || 'plaintext',
        expiry: expiry || null,
        burnAfterRead: burnAfterRead || false
    });
    res.json(paste);
});

app.get('/api/pastes/:id', (req, res) => {
    const paste = pasteManager.get(req.params.id);
    if (!paste) return res.status(404).json({ error: 'Paste not found' });
    if (paste.burnAfterRead) pasteManager.delete(req.params.id);
    res.json(paste);
});

app.delete('/api/pastes/:id', (req, res) => {
    if (pasteManager.delete(req.params.id)) {
        res.json({ message: 'Paste deleted' });
    } else {
        res.status(404).json({ error: 'Paste not found' });
    }
});

app.get('/api/pastes/:id/raw', (req, res) => {
    const paste = pasteManager.get(req.params.id);
    if (!paste) return res.status(404).json({ error: 'Paste not found' });
    res.type('text/plain').send(paste.content);
});

app.get('/api/languages', (req, res) => {
    res.json(hljs.listLanguages());
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

setInterval(() => pasteManager.cleanup(), 60000);

app.listen(PORT, () => {
    console.log(`Pastebin running on http://localhost:${PORT}`);
});
