# EcoPulse Deployment Guide

## 🚀 Production Deployment

This guide covers deploying EcoPulse to production environments.

### Prerequisites

- Docker and Docker Compose installed
- Domain name and SSL certificate (for production)
- MongoDB Atlas account (for production database)
- Cloud provider account (AWS, Google Cloud, Azure, etc.)

### Environment Setup

1. **Create Production Environment File**
   ```bash
   cp env.example .env.production
   ```

2. **Update Production Configuration**
   ```env
   # Production Environment
   NODE_ENV=production
   FLASK_ENV=production
   
   # Production Database (MongoDB Atlas)
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecopulse
   
   # Production URLs
   BACKEND_URL=https://api.ecopulse.com
   FRONTEND_URL=https://ecopulse.com
   
   # Strong Secret Key
   SECRET_KEY=your-very-strong-secret-key-here
   
   # API Keys
   MAP_API_KEY=your-production-google-maps-key
   SHOPIFY_API_KEY=your-production-shopify-key
   SHOPIFY_SECRET=your-production-shopify-secret
   ```

### Docker Production Build

1. **Build Production Images**
   ```bash
   docker-compose -f docker-compose.prod.yml build
   ```

2. **Start Production Services**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

### Cloud Deployment Options

#### Option 1: AWS ECS/Fargate

1. **Create ECS Cluster**
2. **Push Images to ECR**
3. **Create Task Definitions**
4. **Set up Load Balancer**
5. **Configure Auto Scaling**

#### Option 2: Google Cloud Run

1. **Build and Push Images**
   ```bash
   gcloud builds submit --tag gcr.io/PROJECT_ID/ecopulse-frontend
   gcloud builds submit --tag gcr.io/PROJECT_ID/ecopulse-backend
   ```

2. **Deploy Services**
   ```bash
   gcloud run deploy ecopulse-frontend --image gcr.io/PROJECT_ID/ecopulse-frontend
   gcloud run deploy ecopulse-backend --image gcr.io/PROJECT_ID/ecopulse-backend
   ```

#### Option 3: Azure Container Instances

1. **Create Resource Group**
2. **Deploy Container Instances**
3. **Configure Networking**
4. **Set up Monitoring**

### Database Setup

1. **MongoDB Atlas Configuration**
   - Create cluster
   - Set up user authentication
   - Configure network access
   - Enable backup and monitoring

2. **Database Initialization**
   ```bash
   # Run on production server
   python backend/seed_data.py
   python backend/train_model.py
   ```

### SSL/HTTPS Configuration

1. **Obtain SSL Certificate**
   - Let's Encrypt (free)
   - Commercial certificate
   - Cloud provider certificate

2. **Configure Reverse Proxy**
   - Nginx configuration
   - Apache configuration
   - Cloud Load Balancer

### Monitoring and Logging

1. **Application Monitoring**
   - Health check endpoints
   - Performance metrics
   - Error tracking

2. **Log Management**
   - Centralized logging
   - Log rotation
   - Alert configuration

### Security Checklist

- [ ] Strong JWT secret key
- [ ] HTTPS enabled
- [ ] Database authentication
- [ ] API rate limiting
- [ ] Input validation
- [ ] CORS configuration
- [ ] Security headers
- [ ] Regular updates

### Performance Optimization

1. **Frontend Optimization**
   - Code splitting
   - Image optimization
   - CDN configuration
   - Caching strategies

2. **Backend Optimization**
   - Database indexing
   - Query optimization
   - Caching layer
   - Load balancing

### Backup Strategy

1. **Database Backups**
   - Automated daily backups
   - Point-in-time recovery
   - Cross-region replication

2. **Application Backups**
   - Code repository
   - Configuration files
   - Environment variables

### Scaling Considerations

1. **Horizontal Scaling**
   - Multiple backend instances
   - Load balancer configuration
   - Database sharding

2. **Vertical Scaling**
   - Resource monitoring
   - Performance tuning
   - Capacity planning

### Maintenance

1. **Regular Updates**
   - Security patches
   - Dependency updates
   - Feature releases

2. **Monitoring**
   - Uptime monitoring
   - Performance metrics
   - Error tracking
   - User analytics

### Troubleshooting

1. **Common Issues**
   - Port conflicts
   - Database connection issues
   - Memory leaks
   - Performance bottlenecks

2. **Debug Tools**
   - Application logs
   - Database logs
   - System metrics
   - Network diagnostics

### Support and Maintenance

- Regular health checks
- Performance monitoring
- Security updates
- Feature enhancements
- User support

## 📞 Support

For deployment support and questions:
- Documentation: `/docs/`
- Issues: GitHub Issues
- Email: support@ecopulse.com
