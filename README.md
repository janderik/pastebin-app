# pastebin-app

![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.18+-black.svg?style=flat&logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

A lightweight code sharing platform with syntax highlighting, expiry options, and burn-after-read capability. Share code snippets instantly without an account.

## Features

- **Syntax Highlighting** - 180+ languages via highlight.js
- **Code Editor** - Tab support, monospace font
- **Expiry Options** - 1 hour, 24 hours, 1 week, 30 days, or never
- **Burn After Reading** - One-time view pastes
- **Raw View** - Access raw content via `/api/pastes/{id}/raw`
- **View Counter** - Track paste views
- **No Database** - In-memory storage

## Quick Start

```bash
git clone https://github.com/janderik/pastebin-app.git
cd pastebin-app
npm install
npm start
```

Visit `http://localhost:3000`

### Docker

```bash
docker-compose up
```

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/pastes` | Create a new paste |
| GET | `/api/pastes/:id` | Get a paste |
| DELETE | `/api/pastes/:id` | Delete a paste |
| GET | `/api/pastes/:id/raw` | Get raw content |
| GET | `/api/languages` | List supported languages |

### Create Paste

```bash
curl -X POST http://localhost:3000/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "console.log(\"Hello World\");",
    "title": "My Snippet",
    "language": "javascript",
    "expiry": 24,
    "burnAfterRead": false
  }'
```

## Supported Languages

JavaScript, Python, Java, C++, HTML, CSS, SQL, Bash, JSON, YAML, Go, Rust, TypeScript, PHP, Ruby, Swift, Kotlin, and 160+ more via highlight.js.

## Architecture

```
pastebin-app/
├── src/
│   ├── server.js            # Express server & routes
│   └── pastes/
│       └── PasteManager.js  # Paste CRUD operations
├── public/
│   └── index.html           # Web frontend
├── package.json
├── Dockerfile
└── docker-compose.yml
```

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/awesome`
3. Commit changes: `git commit -m 'Add awesome feature'`
4. Push: `git push origin feature/awesome`
5. Open Pull Request

## License

MIT License
