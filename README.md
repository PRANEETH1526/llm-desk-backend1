# LLM Desk Backend

Backend service for the LLM Desk application.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Running the Server

```bash
# Start the server
npm start

# Development mode (with auto-reload)
npm run dev
```

The server will start on port 3000 (or the port specified in the `PORT` environment variable).

## API Endpoints

| Method | Endpoint  | Description      |
|--------|-----------|------------------|
| GET    | /         | Server info      |
| GET    | /health   | Health check     |
| GET    | /api      | API information  |

## Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000
```

## License

ISC