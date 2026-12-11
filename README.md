# TaskFlow – Smart Task Manager

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). TaskFlow helps users create, organize, update, and track their daily tasks through a modern dashboard.

## Live Demo

**Live Application:** https://task-flow-kohl-eta.vercel.app/

**GitHub Repository:** https://github.com/2300040348ece-cmd/TaskFlow

## Features

- Create new tasks with title, description, priority, and due date.
- View all saved tasks.
- Edit existing tasks.
- Delete tasks with confirmation.
- Update task status.
- Dashboard statistics for total, pending, in-progress, and completed tasks.
- Search and filter tasks (where implemented in the current UI).

## Application Screenshots

### 1. TaskFlow Dashboard
![Dashboard](screenshots/01.dashboard.jpg)

### 2. Add New Task
![Add Task](screenshots/02.add-task.jpg)

### 3. Edit Task
![Edit Task](screenshots/03.edit-task.jpg)

### 4. Task Status
![Task Status](screenshots/04.task-status.jpg)

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Deployment**
- Vercel – Frontend hosting
- Render – Backend hosting
- MongoDB Atlas – Cloud database

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── screenshots/
│   ├── 01.dashboard.jpg
│   ├── 02.add-task.jpg
│   ├── 03.edit-task.jpg
│   └── 04.task-status.jpg
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/2300040348ece-cmd/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Deployment

TaskFlow is deployed and accessible online.

- **Frontend:** Hosted on Vercel.
- **Backend:** Hosted on Render.
- **Database:** MongoDB Atlas.

The deployed frontend communicates with the backend API hosted on Render.

Live application: https://task-flow-kohl-eta.vercel.app/

## Manual Testing

The following workflows were manually tested:

- Creating tasks.
- Viewing saved tasks.
- Editing tasks.
- Deleting tasks.
- Updating task status.
- Checking frontend and backend communication with MongoDB.

Automated tests have not yet been implemented.

## Code0 AI Development Experience

Code0 was used as an AI development assistant during the project.

Five development activities were completed:

1. **Repository Exploration:** Reviewed the MERN architecture, database connection, and CRUD operations.
2. **Backend Review:** Examined validation rules, API responses, and error handling.
3. **Frontend Review:** Examined React state management, component communication, and data flow.
4. **Code Quality Review:** Reviewed project structure, duplicated code, and maintainability.
5. **Final Testing Review:** Identified missing test cases, potential failures, and reliability improvements.

These five review activities were read-only. Findings were checked against the project files and existing manual tests.

## Known Limitations

- Automated tests are not yet implemented.
- API configuration is currently hardcoded rather than centralized using environment variables.
- Authentication is not implemented.
- Backend error handling can be improved.
- Quick status toggle does not currently include every status.
- Due dates cannot currently be edited through the edit form.

## Future Improvements

- Add automated frontend and backend tests.
- Centralize API configuration using environment variables.
- Improve error handling and validation.
- Add user authentication.
- Improve task filtering and status management.
- Add more task management features.

## GitHub Repository

https://github.com/2300040348ece-cmd/TaskFlow

---

**TaskFlow – Organize your work. Track your progress.**