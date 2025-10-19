# EcoPulse - Carbon Footprint Tracker with Gamification

EcoPulse is a comprehensive full-stack application that helps users track their carbon footprint through gamification, AI insights, and sustainable shopping. Built with React, Flask, MongoDB, and machine learning capabilities.

## 🌱 Features

### Core Functionality
- **Carbon Footprint Tracking**: Log daily activities across food, transport, electricity, and daily activities
- **AI-Powered Insights**: Machine learning model provides personalized recommendations
- **Gamification**: Earn EcoPoints, maintain streaks, unlock badges and titles
- **Interactive Dashboard**: Real-time CO₂ tracking with beautiful charts and visualizations
- **Leaderboard**: Compete with other users and see your ranking
- **EcoStore**: Shop sustainable products using earned EcoPoints
- **Scratch Cards**: Generate and redeem scratch cards for discounts and rewards

### Technical Features
- **Responsive Design**: Mobile-first design with TailwindCSS
- **Real-time Updates**: Dynamic updates without page reloads
- **JWT Authentication**: Secure user authentication and authorization
- **Machine Learning**: RandomForestRegressor for CO₂ prediction
- **Docker Support**: Complete containerization with docker-compose
- **Comprehensive Testing**: Unit tests for backend utilities and AI logic

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.9+ (for local development)

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecopulsefrontend
   ```

2. **Set up environment variables**
   ```bash
   cp env.sample .env
   # Edit .env with your configuration
   ```

3. **Start the application**
   ```bash
   # Windows
   run_demo.bat
   
   # Linux/Mac
   ./run_demo.sh
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: localhost:27017

### Local Development

1. **Backend Setup**
   ```bash
   cd backend
   pip install -r requirements.txt
   python train_model.py  # Train the ML model
   python seed_data.py    # Seed sample data
   python app.py          # Start the Flask server
   ```

2. **Frontend Setup**
   ```bash
   npm install --legacy-peer-deps
   npm start
   ```

## 📁 Project Structure

```
ecopulsefrontend/
├── backend/                 # Flask backend
│   ├── app.py              # Main Flask application
│   ├── train_model.py      # ML model training
│   ├── seed_data.py        # Database seeding
│   ├── requirements.txt    # Python dependencies
│   ├── tests/              # Unit tests
│   └── Dockerfile          # Backend container
├── src/                    # React frontend
│   ├── components/         # React components
│   ├── contexts/           # React contexts
│   └── index.css           # TailwindCSS styles
├── docs/                   # Documentation
├── docker-compose.yml      # Docker orchestration
├── tailwind.config.js      # TailwindCSS config
└── README.md              # This file
```

## 🎯 Demo Script

### 6-Step Demo Process

1. **User Registration/Login**
   - Create a new account or login with existing credentials
   - View the welcome dashboard with user stats

2. **Activity Logging**
   - Navigate to the Track page
   - Log various activities (food, transport, electricity, daily activities)
   - See real-time CO₂ calculations and EcoPoints updates

3. **Dashboard Exploration**
   - View today's carbon footprint
   - Explore weekly trends and category breakdowns
   - Read AI-generated insights and recommendations

4. **Leaderboard Competition**
   - Check your ranking among other users
   - View other users' EcoPoints and achievements
   - See your current position and progress

5. **EcoStore Shopping**
   - Browse sustainable products
   - Use EcoPoints to purchase items
   - Generate scratch cards for additional rewards

6. **Gamification Features**
   - Earn badges and titles
   - Maintain daily streaks
   - Redeem scratch cards for discounts

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Activities
- `POST /api/activities` - Log new activity
- `GET /api/dashboard` - Get dashboard data

### Gamification
- `GET /api/leaderboard` - Get leaderboard
- `POST /api/scratch-card` - Generate/redeem scratch card

### Store
- `GET /api/store` - Get available products

## 🧠 Machine Learning

The application uses a RandomForestRegressor to predict CO₂ emissions based on user activities. The model is trained on synthetic data and includes:

- **Feature Engineering**: Categorical encoding, eco-friendly indicators
- **Model Training**: 100 estimators with optimized hyperparameters
- **Prediction**: Real-time CO₂ emission calculation
- **Model Persistence**: Saved as `eco_model.pkl` for production use

## 🎨 Design System

### Color Palette
- **Primary Background**: Pastel Teal (#C1E3D3)
- **Accent Green**: Eco Green (#7CFF91)
- **Highlight Cyan**: Eco Cyan (#00FFD5)
- **Dark Green**: Eco Dark Green (#2D5016)
- **Supporting Colors**: Earthy tones and subtle neon highlights

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

## 🧪 Testing

Run the test suite:

```bash
# Backend tests
cd backend
python -m pytest tests/

# Frontend tests
npm test
```

## 📊 Database Schema

### Collections
- **users**: User profiles, EcoPoints, streaks, badges
- **activities**: Logged activities with CO₂ calculations
- **products**: EcoStore products and pricing
- **stores**: Partner store information
- **scratch_cards**: Generated and redeemed scratch cards
- **leaderboard**: User rankings and statistics

## 🚀 Deployment

### Production Deployment
1. Set up production environment variables
2. Configure MongoDB Atlas or production database
3. Deploy using Docker containers
4. Set up reverse proxy (nginx)
5. Configure SSL certificates

### Environment Variables
```bash
MONGO_URI=mongodb://localhost:27017/ecopulse
SECRET_KEY=your-secret-key
MAP_API_KEY=your-google-maps-key
SHOPIFY_API_KEY=your-shopify-key
SHOPIFY_SECRET=your-shopify-secret
BACKEND_URL=http://localhost:5000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React and Flask communities
- TailwindCSS for styling
- Framer Motion for animations
- Recharts for data visualization
- MongoDB for database
- scikit-learn for machine learning

## 📞 Support

For support and questions, please open an issue in the repository or contact the development team.

---

**EcoPulse** - Making sustainability fun and rewarding! 🌱✨