# Trainee Backend

Backend application for the Simform DevOps Training (Version Control) practical exercise.

## Project Information

- **Type:** Node.js backend application
- **Entry file:** `server.js`
- **Dependencies:** listed in `package.json` (locked in `package-lock.json`)
- **Author:** Prins Paghadar (GitHub: [prins2006](https://github.com/prins2006))

## Project Structure

```
trainee_backend/
├── server.js
├── package.json
└── package-lock.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version) and npm
- Git

## How to Run

```bash
# 1. Clone the repository
git clone https://github.com/prins2006/simform-git-practical.git
cd simform-git-practical/trainee_backend

# 2. Install dependencies
npm install

# 3. Start the server
node server.js
```

The server prints the port it is listening on in the terminal.

## How to Test

1. Start the server with `node server.js` and confirm there are no errors in the terminal.
2. Open the server URL (shown in the terminal) in a browser, or call it with `curl`:
   ```bash
   curl http://localhost:<PORT>/
   ```
3. Start the frontend (see `trainee_frontend/README.md`) and check that it can reach the backend.
4. Stop the server with `Ctrl + C`.
