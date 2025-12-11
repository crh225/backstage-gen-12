# Deployment

## GitOps Workflow

This service uses a GitOps deployment model:

1. **Push to `main`** triggers the CI/CD pipeline
2. **CI** runs tests, lints, and builds the Docker image
3. **Image** is pushed to GitHub Container Registry (GHCR)
4. **ArgoCD manifest** is updated in the GitOps repository
5. **ArgoCD** automatically syncs the deployment to AKS

```mermaid
graph LR
    A[Push to main] --> B[GitHub Actions CI]
    B --> C[Build Docker Image]
    C --> D[Push to GHCR]
    D --> E[Update GitOps Repo]
    E --> F[ArgoCD Sync]
    F --> G[Deploy to AKS]
```

## Environments

| Environment | Namespace | URL |
|-------------|-----------|-----|
| Development | `dev` | https://backstage-gen-12.chrishouse.io |

## Kubernetes Resources

The Helm chart creates:

- **Deployment** - Runs 1-3 replicas
- **Service** - ClusterIP on port 3000
- **HorizontalPodAutoscaler** - Scales based on CPU usage
- **Ingress** - Exposes at `backstage-gen-12.chrishouse.io` with TLS

## Resource Requests

| Resource | Request |
|----------|---------|
| CPU | 100m |
| Memory | 128Mi |

## Monitoring

- **ArgoCD**: https://argocd.chrishouse.io
- **Application**: `backstage-gen-12`
- **Namespace**: `dev`

## Manual Deployment

If needed, deploy manually with Helm:

```bash
helm upgrade --install backstage-gen-12 ./helm \
  --namespace dev \
  --set image.tag=<your-tag>
```
