# ProTask - Advanced Project Management Dashboard

A modern, feature-rich project management dashboard built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies—just powerful functionality delivered with clean, vanilla code.

## 🚀 Features

### Task Management
- ✅ Create, edit, and delete tasks
- 🎯 Set priorities (Low, Medium, High, Urgent)
- 📅 Assign due dates to tasks
- 👤 Assign team members to tasks
- ⏱️ Track estimated hours for completion
- 📝 Add detailed descriptions to tasks

### Kanban Board
- 🔄 Drag-and-drop task management between columns
- 📊 Three-column workflow (To Do → In Progress → Completed)
- 📈 Real-time task counters for each column
- 🎨 Color-coded priority indicators

### Project Management
- 📁 Create and manage multiple projects
- 🏷️ Organize tasks by project
- 🗑️ Delete projects and associated tasks
- 🎯 Filter tasks by specific projects

### Advanced Filtering & Search
- 🔍 Real-time search across task titles and descriptions
- 🔎 Filter by project
- 📊 Filter by status (To Do, In Progress, Completed)
- 📈 Quick statistics dashboard

### Dashboard & Analytics
- 📊 Total tasks counter
- ✅ Completed tasks tracking
- ⏳ In-progress tasks counter
- ⚠️ Overdue tasks detection
- 📉 Real-time statistics updates

### User Experience
- 🌙 Dark mode toggle
- 💾 Local storage persistence
- 📥 Export tasks as JSON
- 🔄 Sync data functionality
- 🔔 Toast notifications
- 📱 Fully responsive design
- ✨ Smooth animations and transitions
- 🎯 Intuitive interface

## 📋 Built-in Projects
The app comes pre-loaded with sample projects:
- Personal
- Work
- Study

You can create your own projects and customize as needed.

## 💻 Technology Stack
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and Grid/Flexbox
- **JavaScript (ES6+)** - Vanilla JavaScript, no frameworks
- **Font Awesome 6.4.0** - Icon library
- **Local Storage API** - Data persistence

## 🎯 How to Use

### Getting Started
1. Open `index.html` in your web browser
2. Start creating tasks immediately

### Creating a Task
1. Click the **"New Task"** button
2. Fill in the task details:
   - Task title (required)
   - Select project (required)
   - Set priority level
   - Choose status (To Do, In Progress, Completed)
   - Set due date
   - Add description
   - Assign to team member
   - Estimate hours needed
3. Click **"Create Task"**

### Managing Tasks
- **View Details**: Click the task card to see full details
- **Edit Status**: Drag and drop tasks between columns
- **Delete Task**: Click the delete button on the task card
- **Search**: Use the search bar to find tasks by title or description

### Managing Projects
1. Click the **"Manage Projects"** button (in sidebar or header)
2. Add new projects by entering a project name
3. Delete existing projects if needed

### Using Dark Mode
- Click the moon/sun icon in the navigation bar to toggle dark mode
- Your preference is saved automatically

### Exporting Data
- Click the **"Export"** button to download all tasks and projects as a JSON file
- Useful for backups or sharing data

### Clearing Data
- Click the **"Clear All"** button to reset everything (use with caution!)

## 📁 Project Structure
```
Student management UI/
├── index.html       # Main HTML file
├── style.css        # All styling
├── script.js        # Application logic
└── README.md        # This file
```

## 💾 Data Storage
All data is stored locally in your browser using the Local Storage API:
- No server required
- Data persists between sessions
- No cloud dependency
- Maximum storage: ~5-10MB (browser dependent)

## 🎨 Customization

### Change Color Scheme
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --danger-color: #ef4444;
    --success-color: #10b981;
    --warning-color: #f59e0b;
}
```

### Modify Priority Levels
Edit the priority options in the task form in `index.html` and add corresponding styles in `style.css`.

## 🔧 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📊 Statistics
- **Lines of Code**: ~1500+ lines of high-quality code
- **Features**: 20+ advanced features
- **Animation Effects**: 5+ smooth transitions
- **Responsive Breakpoints**: 3 (desktop, tablet, mobile)

## 🎓 Learning Resources
This project demonstrates:
- Vanilla JavaScript ES6+ best practices
- Modern CSS3 techniques (Grid, Flexbox, Variables)
- Local Storage API usage
- Drag and Drop API implementation
- Form handling and validation
- DOM manipulation techniques
- Event handling and delegation
- Data persistence patterns

## 📝 Notes
- All data is stored locally in your browser
- Clearing browser cache will delete all data (export first!)
- The app works offline once loaded
- No internet connection required after initial load

## 🚀 Future Enhancement Ideas
- [ ] Recurring tasks
- [ ] Task reminders/notifications
- [ ] Team collaboration features
- [ ] Calendar view
- [ ] Gantt chart visualization
- [ ] Time tracking
- [ ] Activity log
- [ ] Custom fields
- [ ] Task templates
- [ ] Integration with cloud storage

## 📄 License
Free to use and modify for personal and commercial projects.

## 👨‍💻 Author
Created as an advanced frontend project showcasing modern web development practices.

---

**Enjoy managing your projects with ProTask!** 🎉
