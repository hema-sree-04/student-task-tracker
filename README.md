# Student Task Tracker

A simple MERN stack application designed to help college students manage assignments, lab records, and project deadlines in one place.

Student Task Tracker allows users to create, update, delete, search, filter, and track tasks based on their completion status and deadlines.

## 1. Features and Functionality

- Add tasks with title, subject, due date, priority, and optional notes.
- Edit existing task details.
- Delete tasks.
- Mark tasks as completed or pending.
- Filter tasks by status — All, Pending, and Done.
- Filter tasks by subject.
- Search tasks by title, subject, or note.
- Highlight overdue pending tasks.
- Store task information persistently in MongoDB.
- User-friendly task management interface.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| Express.js | Backend API framework |
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| Node.js | Backend runtime |
| CSS | Styling |
| Git and GitHub | Version control and source code hosting |
| Code0 | AI-assisted development |
| Render | Backend deployment |
| Vercel | Frontend deployment |

## 3. Project Architecture

The application follows a client-server architecture.

```text
Student Task Tracker
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

### Application Workflow

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the Express backend.
3. Express routes process incoming requests.
4. Mongoose communicates with MongoDB to perform database operations.
5. The backend returns API responses to the frontend.
6. React updates the interface with the latest task information.

## 4. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB local installation or MongoDB Atlas account
- Git

### Clone the Repository

```bash
git clone https://github.com/hema-sree-04/student-task-tracker.git
cd student-task-tracker
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder using `.env.example` as a reference.

Configure the MongoDB connection:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

The backend runs locally at:

`http://localhost:5000`

### Frontend Setup

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the application at:

`http://localhost:5173`

The Vite development server proxies API requests to the local backend.

## 5. API Endpoints

Base path: `/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update task details or completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

### API Functionality

- Supports task creation and retrieval.
- Supports updating task information.
- Supports changing task completion status.
- Supports deleting tasks.
- Supports filtering and searching using query parameters.
- Uses JSON request and response data.

## 6. Validation and Error Handling

- Validates required task information.
- Handles invalid or missing task data.
- Handles invalid task identifiers and database errors.
- Uses appropriate HTTP response statuses.
- Handles backend and database connection failures.
- Keeps database credentials in environment variables rather than source code.

## 7. Testing and Debugging

The following major application workflows were checked during development:

| Test case | Expected behaviour |
|---|---|
| Load tasks | Existing tasks are displayed |
| Create task | New task is saved and displayed |
| Refresh page | Saved tasks remain available |
| Edit task | Updated information is displayed |
| Delete task | Selected task is removed |
| Mark completed | Task status changes |
| Filter tasks | Matching tasks are displayed |
| Search tasks | Relevant tasks are displayed |
| Overdue task | Pending overdue task is highlighted |

The frontend and backend were checked after deployment to verify API connectivity and database operations.

## 8. Deployment

The frontend and backend are deployed separately.

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

### Live Application

- Frontend Demo: https://student-task-tracker-client.vercel.app/
- Backend API: https://student-task-tracker-h6by.onrender.com/
- GitHub Repository: https://github.com/hema-sree-04/student-task-tracker

## 9. Screenshots and Demo

Application screenshots can be found in the `screenshots/` folder.

The following screenshots are included to demonstrate the application:

1. Main task dashboard.
2. Add task form.
3. Task list with pending and completed tasks.
4. Editing a task.
5. Search and filter functionality.
6. Overdue task highlighting.

## 10. AI-Assisted Development Experience — Code0

Code0 was used throughout the development of this project as an AI-assisted development tool integrated into Visual Studio Code.

It assisted with understanding requirements, generating and refining components, implementing backend functionality, integrating the database, debugging issues, and improving the application.

### Specific Code0 Development Activities

**1. Project Setup and Architecture**

- Used Code0 to assist with setting up the MERN project structure.
- Worked on the frontend and backend folder organization.
- Separated React components, backend routes, and database models.

**2. React Frontend Development**

- Used Code0 to assist with building the task management interface.
- Developed task forms and task listing components.
- Implemented task searching, filtering, and status management.
- Refined the interface and CSS styling.

**3. Backend API and Database Integration**

- Used Code0 to assist with Express API implementation.
- Implemented CRUD operations for tasks.
- Integrated MongoDB using Mongoose.
- Worked on database connection and API request handling.

**4. Debugging and Code Refinement**

- Used Code0 to help identify and resolve development errors.
- Reviewed API integration and application behaviour.
- Refined code and addressed issues encountered during development.

**5. Deployment and Application Verification**

- Used Code0 as development assistance while preparing the application for deployment.
- Deployed the backend using Render and frontend using Vercel.
- Checked the main task management workflows and verified that task data persisted in MongoDB.

### Independent Verification

After using Code0, the application was run and its major workflows were checked. API connectivity, task creation, updating, deletion, persistence, and deployed application access were verified.

Code0 helped accelerate development, while testing and checking the resulting application helped establish an understanding of the implementation.

## 11. Limitations and Future Improvements

- User authentication and individual student accounts are not currently implemented.
- Notifications and reminders for approaching deadlines could be added.
- Calendar-based task viewing could improve deadline management.
- Additional automated tests could improve application reliability.

## 12. Conclusion

Student Task Tracker provides a simple way for college students to organize academic tasks and monitor their deadlines.

The project demonstrates the integration of MongoDB, Express.js, React.js, and Node.js, along with AI-assisted development using Code0 and deployment using Render and Vercel.
