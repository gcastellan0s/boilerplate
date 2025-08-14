# MPHNTR

A full-stack web application built with FastAPI backend and Quasar frontend, featuring a comprehensive admin dashboard with analytics, user management, and e-commerce capabilities.

## 🏗️ Architecture

- **Backend**: FastAPI with GraphQL API (Strawberry)
- **Frontend**: Quasar (Vue.js 3) with Composition API
- **Database**: MongoDB
- **Infrastructure**: Docker Compose for development

## 📋 Prerequisites

- Node.js 18+ 
- Python 3.8+
- Docker & Docker Compose
- yarn or npm

## 🚀 Quick Start

### Using Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd mphntr
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start all services:
```bash
docker-compose up -d
```

The application will be available at:
- Frontend: http://localhost:9000
- Backend API: http://localhost:8000
- GraphQL Playground: http://localhost:8000/graphql

### Manual Setup

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start the backend server:
```bash
python main.py
```

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
yarn install
# or
npm install
```

3. Start development server:
```bash
quasar dev
```

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern, fast web framework for Python
- **Strawberry GraphQL**: Python GraphQL library
- **Motor**: Async MongoDB driver
- **Uvicorn**: ASGI server

### Frontend
- **Quasar Framework**: Vue.js based framework
- **Vue 3**: Progressive JavaScript framework
- **Pinia**: State management
- **Vue Router**: Client-side routing
- **Axios**: HTTP client

### Additional Libraries
- **ApexCharts**: Interactive charts
- **Chart.js**: Canvas-based charts
- **ECharts**: Visualization library
- **Mapbox**: Interactive maps
- **FullCalendar**: Calendar component
- **Vuedraggable**: Drag and drop functionality

## 📁 Project Structure

```
mphntr/
├── backend/           # FastAPI backend
│   ├── app/          # Application modules
│   ├── services/     # Business logic
│   ├── tasks/        # Background tasks
│   ├── main.py       # Application entry point
│   └── requirements.txt
├── frontend/         # Quasar frontend
│   ├── src/
│   │   ├── components/  # Vue components
│   │   ├── pages/      # Page components
│   │   ├── layouts/    # Layout components
│   │   ├── stores/     # Pinia stores
│   │   └── router/     # Route definitions
│   └── package.json
├── dockerfiles/      # Docker configurations
├── docker-compose.yml
└── files/           # File storage
```

## 🎨 Features

### Dashboard & Analytics
- Interactive charts and graphs
- Real-time analytics
- Data visualization with multiple chart libraries
- Performance metrics tracking

### User Management
- User profiles and settings
- Role-based permissions
- Account management
- Activity timelines

### E-commerce
- Product management
- Order processing
- Payment integration
- Sales analytics

### Academy/Learning
- Course management
- Progress tracking
- Instructor profiles
- Certification system

### Communication
- Chat functionality
- Email templates
- Notification system

### Additional Features
- Multi-language support (i18n)
- Dark/Light theme
- Mobile responsive design
- Progressive Web App (PWA) capabilities
- Maps integration (Mapbox, Leaflet)
- File upload/management
- Calendar functionality
- Invoice system

## 🔧 Development

### Backend Development

The backend uses FastAPI with GraphQL. To add new functionality:

1. Define GraphQL types in the schema
2. Create resolvers for your queries/mutations
3. Add business logic in the services directory

### Frontend Development

The frontend is built with Quasar. Key development practices:

1. Components are organized by feature in `/src/components/`
2. Pages use the router system
3. State management with Pinia stores
4. Use Quasar components for consistent UI

### Environment Variables

Create a `.env` file with:
```env
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=password
MONGO_INITDB_DATABASE=mphntr
MONGO_PORT=27017
```

## 📱 Mobile Development

The frontend includes Capacitor configuration for mobile app development:

```bash
cd frontend
npx cap add ios
npx cap add android
npx cap run ios
```

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

## 📦 Production Build

### Frontend
```bash
cd frontend
quasar build
```

### Docker Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please contact: pratikpatelpp802@gmail.com