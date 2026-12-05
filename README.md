# Backend-mern

An Express and MongoDB backend for a simple user-management CRUD application.

[Repository](https://github.com/MirzaAlbab/Backend-mern)

## Features

- User routes, controller, and Mongoose model
- JSON request handling and CORS
- Example API requests in request.rest

## Technology

`express` ^4.18.2 · `mongoose` ^6.9.0

## Getting started

Install Node.js and make a MongoDB instance available.

```bash
git clone https://github.com/MirzaAlbab/Backend-mern.git
cd Backend-mern
```

```bash
npm install
```

Create `.env` in the project root with the variable read by `index.js`:

```dotenv
db=mongodb://127.0.0.1:27017/mern_users
```

Start the API:

```bash
node index.js
```

The application listens on `http://localhost:5000`. Review `routes/UserRoute.js` and `request.rest` for endpoint usage.

## Development and checks

The `npm test` command is a placeholder and exits with an error. Use `request.rest` to exercise local endpoints; add automated route and validation tests when extending the API.

## Project structure

- `controllers/` — Request handlers
- `models/` — Data models
- `routes/` — HTTP route definitions

## Project notes

Companion frontend: [Front-mern](https://github.com/MirzaAlbab/Front-mern).

## License

Original project code is available under the [MIT License](LICENSE). Third-party libraries, templates, datasets, and assets retain their own terms and attribution.

## API access control

Set `API_TOKEN` to a strong, private random value in the server environment. All API routes (including reads) require `Authorization: Bearer <token>`; missing configuration denies every request. Do not place this token in public browser code: use a trusted same-origin backend/proxy to attach it. Rotate any previously exposed token.

Set `CORS_ORIGIN` to the exact trusted frontend origin (for example `https://app.example.com`); comma-separated origins are supported. When unset, cross-origin browser access is disabled. Same-origin clients do not require CORS. CORS is not an authentication mechanism.

Run `npm test` to check access-control regressions. Dependency lockfile was updated within existing semver ranges; `npm audit --omit=dev` reports zero production advisories at update time.
