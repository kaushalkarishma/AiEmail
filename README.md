# AiEmail

A full-stack web application for email writing assistance using AI, featuring a Spring Boot backend and React frontend.

## 📋 Project Structure

```
AiEmail/
├── backend/                    # Spring Boot Java backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/          # Java source code
│   │   │   └── resources/     # Application properties and configs
│   │   └── test/              # Unit tests
│   ├── pom.xml                # Maven configuration
│   └── mvnw                   # Maven wrapper
├── frontend/                   # React.js frontend
│   ├── email-writer/          # React app source
│   ├── package.json           # Node dependencies
│   └── vite.config.js         # Vite configuration
├── extension-file/            # Browser extension or additional files
└── README.md                  # This file
```

## 🛠️ Tech Stack

### Backend
- **Java** with Spring Boot
- **Spring Web** - REST API framework
- **Spring WebFlux** - Reactive programming support
- **Lombok** - Code generation library
- **Maven** - Build automation
- **JUnit** - Testing framework

### Frontend
- **React 18.3** - UI library
- **Vite** - Build tool and development server
- **Material-UI (MUI)** - UI component library
- **Axios** - HTTP client
- **Emotion** - CSS-in-JS styling
- **ESLint** - Code linting

## 🚀 Getting Started

### Prerequisites
- Java 8+ (JDK)
- Node.js 16+ and npm
- Maven 3.6+
- Git

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies and build:
```bash
mvn clean install
```

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080` by default.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will typically run on `http://localhost:5173` (Vite default).

## 📦 Building for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/email-writer-sb-*.jar
```

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in the `dist` directory.

## 🧪 Testing

### Backend
```bash
cd backend
mvn test
```

### Frontend
```bash
cd frontend
npm run lint
```

## 📝 Configuration

### Backend (application.properties)
Located at `backend/src/main/resources/application.properties`
- Configure port, database, and other Spring Boot settings here

### Frontend (vite.config.js)
Located at `frontend/vite.config.js`
- Configure Vite build options and development server settings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source. See LICENSE file for details.

## 📞 Support

For support, email kaushalkarishma@example.com or open an issue in the GitHub repository.

---

**Repository:** https://github.com/kaushalkarishma/AiEmail
