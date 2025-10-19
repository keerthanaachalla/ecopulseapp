# EcoPulse Architecture Documentation

## System Overview

EcoPulse is a full-stack carbon footprint tracking application built with modern web technologies. The system follows a microservices architecture with clear separation of concerns between frontend, backend, and database layers.

## Architecture Diagram

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React SPA     │    │   Flask API     │    │   MongoDB       │
│   (Frontend)    │◄──►│   (Backend)     │◄──►│   (Database)    │
│                 │    │                 │    │                 │
│ • Dashboard     │    │ • JWT Auth      │    │ • Users         │
│ • Tracking      │    │ • Activity API  │    │ • Activities    │
│ • Leaderboard   │    │ • ML Predictions│    │ • Products      │
│ • EcoStore      │    │ • Gamification  │    │ • Scratch Cards │
│ • Scratch Cards │    │ • Store API     │    │ • Leaderboard   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│   TailwindCSS   │    │   ML Model      │
│   Framer Motion │    │   (scikit-learn)│
│   Recharts      │    │   eco_model.pkl │
└─────────────────┘    └─────────────────┘
```

## Frontend Architecture

### Technology Stack
- **React 18**: Modern React with hooks and functional components
- **TailwindCSS**: Utility-first CSS framework for styling
- **Framer Motion**: Animation library for smooth transitions
- **Recharts**: Data visualization library for charts
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication

### Component Structure
```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── ProtectedRoute.js
│   ├── DASHBOARD/
│   │   └── Dashboard.js
│   ├── Activities/
│   │   └── ActivityTracker.js
│   ├── Leaderboard/
│   │   └── Leaderboard.js
│   ├── EcoStore/
│   │   └── EcoStore.js
│   └── Common/
│       └── Navbar.js
├── contexts/
│   ├── AuthContext.js
│   └── DataContext.js
└── App.js
```

### State Management
- **AuthContext**: Manages user authentication state and JWT tokens
- **DataContext**: Handles application data fetching and caching
- **Local State**: Component-level state using React hooks

### Design System
- **Color Palette**: Eco-themed pastel colors with natural tones
- **Typography**: Inter font family for readability
- **Components**: Reusable UI components with consistent styling
- **Animations**: Subtle animations using Framer Motion

## Backend Architecture

### Technology Stack
- **Flask**: Lightweight Python web framework
- **Flask-RESTful**: RESTful API development
- **Flask-JWT-Extended**: JWT authentication
- **Flask-CORS**: Cross-origin resource sharing
- **PyMongo**: MongoDB driver for Python
- **scikit-learn**: Machine learning library

### API Structure
```
/api/
├── auth/
│   ├── POST /register
│   └── POST /login
├── activities/
│   └── POST /
├── dashboard/
│   └── GET /
├── leaderboard/
│   └── GET /
├── store/
│   └── GET /
└── scratch-card/
    └── POST /
```

### Data Models

#### User Model
```python
{
    "username": str,
    "email": str,
    "password": str (hashed),
    "eco_points": int,
    "streak_days": int,
    "last_activity": datetime,
    "badges": [str],
    "title": str,
    "total_co2_saved": float,
    "created_at": datetime,
    "is_active": bool
}
```

#### Activity Model
```python
{
    "user_id": ObjectId,
    "activity_type": str,
    "category": str,
    "value": float,
    "unit": str,
    "co2_emission": float,
    "timestamp": datetime,
    "location": dict,
    "notes": str
}
```

### Machine Learning Integration
- **Model**: RandomForestRegressor for CO₂ prediction
- **Features**: Categorical encoding, eco-friendly indicators
- **Training**: Synthetic data generation and model persistence
- **Prediction**: Real-time CO₂ emission calculation

## Database Architecture

### MongoDB Collections

#### Users Collection
- Stores user profiles and gamification data
- Indexed on email and username for fast lookups
- TTL index on last_activity for cleanup

#### Activities Collection
- Logs all user activities with CO₂ calculations
- Compound index on user_id and timestamp
- Supports efficient querying by date ranges

#### Products Collection
- EcoStore product catalog
- Indexed on category and is_active status
- Supports filtering and search operations

#### Scratch Cards Collection
- Generated and redeemed scratch cards
- Indexed on user_id and card_id
- TTL index on expires_at for automatic cleanup

### Data Relationships
- **One-to-Many**: Users → Activities
- **One-to-Many**: Users → Scratch Cards
- **Many-to-Many**: Users ↔ Products (through purchases)

## Security Architecture

### Authentication
- **JWT Tokens**: Stateless authentication with configurable expiration
- **Password Hashing**: bcrypt for secure password storage
- **CORS**: Configured for cross-origin requests

### Authorization
- **Protected Routes**: JWT validation for sensitive endpoints
- **User Context**: User-specific data access control
- **Input Validation**: Request data validation and sanitization

### Data Protection
- **Environment Variables**: Sensitive configuration management
- **HTTPS**: SSL/TLS encryption for production
- **Database Security**: MongoDB authentication and authorization

## Performance Considerations

### Frontend Optimization
- **Code Splitting**: Lazy loading of components
- **Memoization**: React.memo for expensive components
- **Bundle Optimization**: Tree shaking and minification
- **Caching**: API response caching in contexts

### Backend Optimization
- **Database Indexing**: Optimized queries with proper indexes
- **Connection Pooling**: MongoDB connection management
- **Caching**: In-memory caching for frequently accessed data
- **Async Operations**: Non-blocking I/O operations

### Scalability
- **Horizontal Scaling**: Docker container orchestration
- **Load Balancing**: Multiple backend instances
- **Database Sharding**: MongoDB sharding for large datasets
- **CDN**: Static asset delivery optimization

## Deployment Architecture

### Docker Configuration
```yaml
services:
  mongodb:     # Database service
  backend:     # Flask API service
  frontend:    # React SPA service
```

### Environment Management
- **Development**: Local development with hot reloading
- **Staging**: Docker containers with test data
- **Production**: Optimized containers with production settings

### Monitoring and Logging
- **Application Logs**: Structured logging with timestamps
- **Error Tracking**: Exception handling and reporting
- **Performance Metrics**: Response time and throughput monitoring
- **Health Checks**: Service availability monitoring

## API Design Principles

### RESTful Design
- **Resource-Based URLs**: Clear resource identification
- **HTTP Methods**: Proper use of GET, POST, PUT, DELETE
- **Status Codes**: Meaningful HTTP response codes
- **Error Handling**: Consistent error response format

### Response Format
```json
{
  "success": true,
  "data": {...},
  "message": "Operation successful",
  "error": null
}
```

### Error Handling
```json
{
  "success": false,
  "data": null,
  "message": "Operation failed",
  "error": "Detailed error message"
}
```

## Testing Strategy

### Unit Testing
- **Backend**: pytest for API endpoints and utilities
- **Frontend**: Jest and React Testing Library
- **ML Model**: Model accuracy and prediction testing

### Integration Testing
- **API Testing**: End-to-end API workflow testing
- **Database Testing**: Data persistence and retrieval testing
- **Authentication Testing**: Login/logout flow testing

### Performance Testing
- **Load Testing**: Concurrent user simulation
- **Stress Testing**: System limits and breaking points
- **Database Performance**: Query optimization and indexing

## Future Enhancements

### Planned Features
- **Real-time Notifications**: WebSocket integration
- **Mobile App**: React Native mobile application
- **Advanced Analytics**: Detailed carbon footprint analytics
- **Social Features**: User communities and challenges
- **API Integrations**: Third-party service integrations

### Technical Improvements
- **Microservices**: Service decomposition for scalability
- **Event Sourcing**: Event-driven architecture
- **Caching Layer**: Redis for improved performance
- **Message Queue**: Asynchronous task processing

## Conclusion

EcoPulse follows modern web development best practices with a focus on scalability, maintainability, and user experience. The architecture supports both current requirements and future growth while maintaining code quality and performance standards.
