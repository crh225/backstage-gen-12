# API Reference

## Endpoints

Base URL: `https://backstage-gen-12.chrishouse.io`


### GET /api/hello

Returns a hello world message.

**Response:**
```json
{
  "message": "Hello from backstage-gen-12!",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

### GET /health

Health check endpoint for Kubernetes liveness probes.

**Response:**
```json
{
  "status": "healthy",
  "service": "backstage-gen-12",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

### GET /ready

Readiness check endpoint for Kubernetes readiness probes.

**Response:**
```json
{
  "status": "ready",
  "service": "backstage-gen-12",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment mode | `development` |


