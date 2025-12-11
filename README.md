# backstage-gen-12

backstage-gen-12

## Live URL

🌐 **https://backstage-gen-12.chrishouse.io**

| Endpoint | URL |
|----------|-----|
| Health | https://backstage-gen-12.chrishouse.io/health |
| Ready | https://backstage-gen-12.chrishouse.io/ready |
| API | https://backstage-gen-12.chrishouse.io/api/hello |

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The service will start on port 3000.

### Building

```bash
npm run build
```

### Testing

```bash
npm test
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/ready` | GET | Readiness check |
| `/api/hello` | GET | Example endpoint |

## Docker

Build the image:

```bash
docker build -t backstage-gen-12 .
```

Run the container:

```bash
docker run -p 3000:3000 backstage-gen-12
```

## Kubernetes Deployment

Deploy using Helm:

```bash
helm install backstage-gen-12 ./helm
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |



## Owner

group:default/crh225
