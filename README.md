# Team Robin Hood - Backend

This is a simple **Express.js** backend server setup for the **Team Robin Hood** project.  
The server listens on port `3000` and serves a basic "Hello World!" message when accessed via the root route (`/`).

---

## 📌 Project Structure

```
backend/
├── node_modules/       # Installed dependencies
├── src/
│   └── index.js       # Main server entry point
├── package.json       # Project metadata & scripts
├── package-lock.json  # Dependency lock file
└── README.md          # Project documentation
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd team-robin-hood/backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the server

```bash
npm start
```

Or if you have **nodemon** installed:

```bash
npm run dev
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description            |
| ------ | -------- | ---------------------- |
| GET    | `/`      | Returns `Hello World!` |

---

## ⚙️ Scripts

Defined in `package.json`:

- `start` → Starts the server with Node.js
- `dev` → Starts the server with Nodemon (hot reload)

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**

---

## 📖 Example

Start the server:

```bash
npm run dev
```

Visit in browser:

```
http://localhost:3000/
```

You should see:

```
Hello World!
```

---