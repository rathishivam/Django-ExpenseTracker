# ExpenseTracker - Docker & Kubernetes Ready

A full-stack expense tracking application with Django backend, React frontend, and MySQL database, ready for Docker and Kubernetes (EKS) deployment.

## Features

- **Backend (Django)**
  - REST API with JWT authentication
  - User management (signup, login, password reset)
  - Expense tracking and management
  - Tag management for expenses
  - CORS-enabled for frontend communication

- **Frontend (React)**
  - Modern Material-UI interface
  - Responsive design
  - User authentication
  - Dashboard with expense analytics
  - Expense and tag management

- **Infrastructure**
  - Docker containerization
  - Docker Compose for local development
  - Kubernetes manifests for EKS
  - MySQL database
  - Environment variable configuration
  - Health checks and probes

## Project Structure

```
expensetracker/
├── expensetracker/          # Django backend
│   ├── expensetracker/      # Project settings
│   ├── user_management/     # User app
│   ├── Dockerfile           # Backend container
│   ├── requirements.txt      # Python dependencies
│   └── wait-for-db.sh       # Database startup script
├── frontend/                # React frontend
│   ├── src/                 # React source code
│   ├── Dockerfile           # Frontend container
│   ├── nginx.conf           # Nginx configuration
│   └── package.json         # Node dependencies
├── k8s/                     # Kubernetes manifests
│   ├── 01-namespace.yaml
│   ├── 02-configmap.yaml
│   ├── 03-secret.yaml
│   ├── 04-mysql.yaml
│   ├── 05-backend.yaml
│   ├── 06-frontend.yaml
│   └── 07-ingress.yaml
├── docker-compose.yml       # Local development orchestration
├── DEPLOYMENT.md            # EKS deployment guide
└── .env                     # Environment variables
```

## Prerequisites

### For Local Development
- Docker & Docker Compose
- Python 3.11+
- Node.js 18+

### For EKS Deployment
- AWS account
- EKS cluster configured
- kubectl installed
- Docker registry (ECR recommended)

## Local Development Setup

### 1. Clone and Navigate

```bash
cd expensetracker
```

### 2. Configure Environment

```bash
# Copy and edit environment variables
cp .env.example .env
# Edit .env with your configuration
```

### 3. Start Services

```bash
docker-compose up --build
```

Services will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/api/docs

### 4. Database Migrations

```bash
# First, get the backend container ID
docker-compose ps

# Run migrations
docker exec <backend_container_id> python manage.py migrate

# Create superuser (optional)
docker exec -it <backend_container_id> python manage.py createsuperuser
```

## Environment Variables

All configuration is managed through environment variables. See `.env.example` for a complete list.

### Key Variables

```bash
# Database
DB_NAME=expensetracker
DB_USER=expensetracker_user
DB_PASSWORD=password
DB_HOST=db           # In Docker: 'db', In Kubernetes: 'expensetracker-mysql'
DB_PORT=3306

# Django
SECRET_KEY=your-secret-key
DEBUG=True           # False in production
ALLOWED_HOSTS=localhost,127.0.0.1

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:3000

# Frontend
REACT_APP_API_BASE_URL=/api/  # or http://backend:8000
```

## Docker Deployment

### Build Images

```bash
# Backend
docker build -t expensetracker-backend:latest ./expensetracker

# Frontend
docker build -t expensetracker-frontend:latest ./frontend
```

### Push to Registry

```bash
# Tag for ECR
docker tag expensetracker-backend:latest YOUR_ECR_URL/expensetracker-backend:latest
docker tag expensetracker-frontend:latest YOUR_ECR_URL/expensetracker-frontend:latest

# Push
docker push YOUR_ECR_URL/expensetracker-backend:latest
docker push YOUR_ECR_URL/expensetracker-frontend:latest
```

## Kubernetes (EKS) Deployment

### Quick Start

```bash
# Deploy all resources
kubectl apply -f k8s/01-namespace.yaml
kubectl apply -f k8s/02-configmap.yaml
kubectl apply -f k8s/03-secret.yaml
kubectl apply -f k8s/04-mysql.yaml
kubectl apply -f k8s/05-backend.yaml
kubectl apply -f k8s/06-frontend.yaml
kubectl apply -f k8s/07-ingress.yaml

# Run migrations
bash scripts/migrate.sh
```

### Check Status

```bash
# View deployments
kubectl get all -n expensetracker

# View logs
kubectl logs -f deployment/expensetracker-backend -n expensetracker

# Port forward
kubectl port-forward svc/expensetracker-frontend 3000:80 -n expensetracker
kubectl port-forward svc/expensetracker-backend 8000:8000 -n expensetracker
```

## API Endpoints

### Authentication
- `POST /api/auth/signup/` - Register new user
- `POST /api/auth/login/` - Login user
- `POST /api/token/` - Get JWT token
- `POST /api/token/refresh/` - Refresh JWT token
- `POST /api/auth/password-reset/` - Request password reset
- `POST /api/auth/password-reset/<uidb64>/<token>/` - Confirm password reset

### Expenses
- `GET /api/expenses/` - List expenses
- `POST /api/expenses/` - Create expense
- `GET /api/expenses/{id}/` - Get expense details
- `PUT /api/expenses/{id}/` - Update expense
- `DELETE /api/expenses/{id}/` - Delete expense

### Tags
- `GET /api/tags/` - List tags
- `POST /api/tags/` - Create tag
- `DELETE /api/tags/{id}/` - Delete tag

## Security Considerations

1. **Secrets Management**: Use AWS Secrets Manager for production
2. **Environment Variables**: Never commit `.env` to version control
3. **Database**: Use RDS for production
4. **SSL/TLS**: Enable HTTPS with AWS ACM
5. **Container Registry**: Use private ECR repositories
6. **IAM Roles**: Configure proper IAM roles for EKS nodes

## Monitoring & Logging

### Local Development
```bash
# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Health checks
curl http://localhost:8000/api/token/  # Should return 401 (expected)
```

### EKS Deployment
```bash
# Pod logs
kubectl logs deployment/expensetracker-backend -n expensetracker

# Events
kubectl get events -n expensetracker

# Metrics
kubectl top nodes
kubectl top pods -n expensetracker
```

## Performance Optimization

- **Frontend**: Multi-stage Docker build with nginx
- **Backend**: Gunicorn with multiple workers
- **Database**: Connection pooling via mysqlclient
- **Kubernetes**: Resource requests/limits configured
- **Caching**: Consider adding Redis for session/cache

## Troubleshooting

### Database Connection Issues
```bash
# Check database connectivity
docker exec <backend> python manage.py dbshell
```

### Frontend Not Connecting to Backend
- Check `REACT_APP_API_BASE_URL` environment variable
- Verify `CORS_ALLOWED_ORIGINS` in Django settings
- Check network connectivity between services

### Kubernetes Pod Issues
```bash
# Describe pod for detailed information
kubectl describe pod <pod-name> -n expensetracker

# Check resource usage
kubectl top pod <pod-name> -n expensetracker
```

## Next Steps

1. Update secret values in production
2. Configure custom domain with Route53
3. Set up CI/CD pipeline (GitHub Actions, GitLab CI, etc.)
4. Implement automated backups for RDS
5. Set up monitoring with CloudWatch
6. Configure auto-scaling policies

## License

This project is open source and available under the MIT License.