# Todo List Application

A full-stack todo list application built with React, Node.js, Express, and MongoDB. This application allows users to create, read, update, and delete todo tasks with a clean and intuitive interface.

## 🚀 Features

- ✅ Add new todo tasks
- ✅ Mark tasks as completed/incomplete
- ✅ Delete tasks
- ✅ Persistent data storage with MongoDB
- ✅ Clean and responsive UI
- ✅ Real-time updates

## 🛠️ Tech Stack

### Frontend
- **React** (with Vite) - User interface
- **CSS3** - Styling
- **Axios** - HTTP client for API calls
- **React Icons** - Icon components (Bootstrap Icons)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (v4.4 or higher)
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd todo-list-app
```

### 2. Install Backend Dependencies
```bash
# In the root directory
npm install express mongoose cors
```

### 3. Install Frontend Dependencies
```bash
# Navigate to the frontend directory (if separate) or install in root
npm install react react-dom axios react-icons
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For Windows (if installed as service)
net start MongoDB

# For macOS (using Homebrew)
brew services start mongodb/brew/mongodb-community

# For Linux
sudo systemctl start mongod
```

### 5. Run the Application

#### Start the Backend Server
```bash
# In the root directory
node index.js
```
The server will start on `http://localhost:3001`

#### Start the Frontend Development Server
```bash
# In a new terminal, navigate to the frontend directory
npm run dev
```
The React app will start on `http://localhost:5173` (or another available port)

## 📁 Project Structure

```
todo-list-app/
├── Models/
│   └── Todo.js              # MongoDB schema for todo items
├── src/
│   ├── assets/
│   │   └── react.svg        # React logo
│   ├── App.jsx              # Main App component
│   ├── App.css              # Main styling
│   ├── Create.jsx           # Component for adding new todos
│   ├── Home.jsx             # Main home component displaying todos
│   ├── index.css            # Global styles
│   ├── main.jsx             # React entry point
│   └── temp.txt             # Temporary file
├── index.js                 # Express server and API routes
└── README.md                # This file
```

## 🔌 API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/get` | Fetch all todos |
| POST   | `/add` | Create a new todo |
| PUT    | `/update/:id` | Mark todo as completed |
| DELETE | `/delete/:id` | Delete a todo |

## 🎯 Usage

1. **Adding a Todo**: Enter your task in the input field and click "Add"
2. **Completing a Todo**: Click on the circle icon next to a task to mark it as completed
3. **Deleting a Todo**: Click on the trash icon to remove a task
4. **Empty State**: When no todos exist, you'll see "You are a FREE BIRD!!" message

## 🔧 Configuration

### Database Configuration
The application connects to MongoDB using the following connection string:
```javascript
mongodb://127.0.0.1:27017/todoDB
```

To modify the database connection:
1. Open `index.js`
2. Update the MongoDB connection string in the `mongoose.connect()` method

### Port Configuration
- Backend server runs on port `3001`
- Frontend development server typically runs on port `5173`

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check if the connection string is correct
   - Verify MongoDB is accessible on localhost:27017

2. **CORS Issues**
   - Make sure the CORS middleware is properly configured in the backend
   - Check if frontend is making requests to the correct backend URL

3. **Module Not Found Errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check if all required packages are listed in package.json

## 🚀 Deployment

### Backend Deployment
1. Set up environment variables for MongoDB connection
2. Update the MongoDB connection string for production
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy the build folder to platforms like Netlify, Vercel, or GitHub Pages
3. Update API URLs to point to your deployed backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ by [Your Name]

---

*Feel free to star ⭐ this repository if you found it helpful!*
