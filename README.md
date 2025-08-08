# Task Manager - Full Stack CRUD Application

A beautiful and functional task management application built with Django REST Framework backend and React frontend.

## Features

- **Create, Read, Update, Delete** tasks
- **Modern UI** with beautiful gradient design
- **Priority levels** (Low, Medium, High)
- **Status tracking** (Pending, In Progress, Completed, Cancelled)
- **Due date management**
- **Responsive design** for mobile and desktop
- **Fast and efficient** with Django REST Framework

## Tech Stack

### Backend
- **Django 5.1.7** - Web framework
- **Django REST Framework 3.15.2** - API framework
- **Django CORS Headers 4.3.1** - Cross-origin resource sharing
- **SQLite** - Database

### Frontend
- **React 19.1.0** - UI library
- **Vite 6.3.5** - Build tool
- **Axios** - HTTP client
- **CSS3** - Styling with modern features

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create superuser (optional):**
   ```bash
   python manage.py createsuperuser
   ```

7. **Start the Django server:**
   ```bash
   python manage.py runserver
   ```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Tasks
- `GET /api/tasks/` - List all tasks
- `POST /api/tasks/` - Create a new task
- `GET /api/tasks/{id}/` - Get a specific task
- `PUT /api/tasks/{id}/` - Update a task
- `DELETE /api/tasks/{id}/` - Delete a task

### Statistics
- `GET /api/tasks/stats/` - Get task statistics

## Task Model

```python
{
  "id": 1,
  "title": "Complete project",
  "description": "Finish the task manager application",
  "priority": "high",  
  "status": "in_progress",  
  "due_date": "2024-01-15T10:00:00Z",
  "created_at": "2024-01-01T12:00:00Z",
  "updated_at": "2024-01-01T12:00:00Z"
}
```

## Usage

1. **Adding Tasks**: Use the form on the left side to create new tasks
2. **Editing Tasks**: Click the "Edit" button on any task card
3. **Deleting Tasks**: Click the "Delete" button and confirm
4. **Viewing Statistics**: Check the dashboard at the top for real-time stats
5. **Filtering**: Tasks are automatically sorted by creation date (newest first)

## Development

### Backend Development
- The Django admin interface is available at `http://localhost:8000/admin/`
- API documentation is available at `http://localhost:8000/api/`

### Frontend Development
- Hot reload is enabled for development
- ESLint is configured for code quality
- The app is fully responsive

## Deployment

### Backend Deployment
1. Set `DEBUG = False` in settings.py
2. Configure production database (PostgreSQL recommended)
3. Set up static file serving
4. Configure CORS for production domain

### Frontend Deployment
1. Build the production version:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder to your hosting service

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License. 