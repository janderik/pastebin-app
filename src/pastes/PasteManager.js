const { v4: uuidv4 } = require('uuid');

class Paste {
    constructor({ content, title, language, expiry, burnAfterRead }) {
        this.id = uuidv4().slice(0, 8);
        this.content = content;
        this.title = title;
        this.language = language;
        this.createdAt = new Date().toISOString();
        this.expiresAt = expiry ? new Date(Date.now() + expiry * 3600000).toISOString() : null;
        this.burnAfterRead = burnAfterRead;
        this.views = 0;
    }

    isExpired() {
        return this.expiresAt && new Date() > new Date(this.expiresAt);
    }
}

class PasteManager {
    constructor() {
        this.pastes = new Map();
    }

    create(data) {
        const paste = new Paste(data);
        this.pastes.set(paste.id, paste);
        return { id: paste.id, title: paste.title, language: paste.language, createdAt: paste.createdAt, expiresAt: paste.expiresAt };
    }

    get(id) {
        const paste = this.pastes.get(id);
        if (!paste || paste.isExpired()) {
            if (paste) this.pastes.delete(id);
            return null;
        }
        paste.views++;
        return paste;
    }

    delete(id) {
        return this.pastes.delete(id);
    }

    cleanup() {
        for (const [id, paste] of this.pastes) {
            if (paste.isExpired()) this.pastes.delete(id);
        }
    }

    list(limit = 20) {
        return Array.from(this.pastes.values())
            .filter(p => !p.isExpired())
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, limit)
            .map(p => ({ id: p.id, title: p.title, language: p.language, views: p.views, createdAt: p.createdAt }));
    }
}

module.exports = PasteManager;
