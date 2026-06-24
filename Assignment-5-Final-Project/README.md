# TaskMaster Pro - Advanced Task Management Application

> A modern, feature-rich task management web application built with HTML, CSS, and JavaScript

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)

## 🌟 Features

### Core Functionality
- ✅ **Create, Edit, Delete Tasks** - Full CRUD operations
- 📅 **Date Management** - Set and track due dates
- 🏷️ **Categories** - Organize by Work, Personal, Shopping, Health
- 🚦 **Priority Levels** - High, Medium, Low with color coding
- ✔️ **Task Completion** - Mark tasks as done

### Advanced Features
- 🔍 **Real-time Search** - Find tasks instantly
- 🔄 **Multiple Sorting** - By date, priority, category, name
- 🎯 **Smart Filters** - Filter by priority and category
- 📊 **Statistics Dashboard** - Track productivity metrics
- 🌓 **Dark/Light Theme** - Toggle themes with persistence
- 📱 **Responsive Design** - Works on all devices
- 💾 **Local Storage** - Data persists across sessions
- 📋 **Multiple Views** - List and Grid layouts
- 🎨 **Smooth Animations** - Enhanced user experience

### View Modes
- **All Tasks** - Complete task overview
- **Today** - Focus on today's tasks
- **Upcoming** - Plan ahead
- **Completed** - Review achievements

## 🚀 Quick Start

### Installation

1. **Download the project files**
   ```bash
   git clone https://github.com/yourusername/taskmaster-pro.git
   cd taskmaster-pro
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):

### Using Local Server

#### Option 1: Python
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

#### Option 2: Node.js
```bash
npx http-server

# Then open: http://localhost:8080
```

#### Option 3: VS Code Live Server
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## 📖 How to Use

### Adding a Task
1. Type task title in the input field
2. (Optional) Set due date
3. Select category (Work/Personal/Shopping/Health)
4. Choose priority level (Low/Medium/High)
5. Click "Add Task" button

### Managing Tasks
- **Complete**: Click the circle checkbox
- **Edit**: Click the edit icon (pencil)
- **Delete**: Click the delete icon (trash)

### Navigation
- Click sidebar buttons to switch views
- Use category buttons to filter by category
- Search box for quick task lookup

### Customization
- **Theme**: Click moon/sun icon in header
- **Layout**: Toggle between list and grid view
- **Sort**: Click "Sort" button for options
- **Filter**: Click "Filter" button for priority filters

## 🎨 Screenshots

### Light Theme - List View
```
┌─────────────────────────────────────────┐
│  TaskMaster Pro    🌙  👤 Guest User   │
├─────────────────────────────────────────┤
│                                         │
│  What needs to be done?    [Add Task]  │
│  📅 Date  🏷️ Category  🚩 Priority   │
│                                         │
│  🔍 Search...          [Sort] [Filter] │
│                                         │
│  ○ Complete project report              │
│     📅 Today  🔴 High  💼 Work         │
│                                         │
│  ○ Buy groceries                        │
│     📅 Tomorrow  🟡 Medium  🛒 Shopping│
│                                         │
└─────────────────────────────────────────┘
```

## 💻 Technical Details

### File Structure
```
taskmaster-pro/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── script.js           # Application logic
├── README.md           # Project documentation
└── PRESENTATION.md     # Detailed presentation
```

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling (Grid, Flexbox, Animations)
- **JavaScript ES6+** - Object-oriented programming
- **Local Storage API** - Data persistence
- **Font Awesome** - Icons

### Browser Compatibility
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

### Performance
- Fast initial load (<1s)
- Smooth 60fps animations
- Efficient DOM rendering
- Optimized local storage operations

## 📱 Responsive Breakpoints

- **Desktop**: > 968px
- **Tablet**: 640px - 968px
- **Mobile**: < 640px

## 🎯 Use Cases

### Personal
- Daily to-do lists
- Shopping lists
- Habit tracking
- Personal goals

### Professional
- Project tasks
- Meeting agendas
- Deadline tracking
- Client management

### Academic
- Assignment tracking
- Study schedules
- Exam preparation
- Group projects

## 🔒 Privacy & Security

- ✅ All data stored locally in browser
- ✅ No server-side storage
- ✅ No data collection
- ✅ No third-party tracking
- ✅ Works completely offline

## 🐛 Known Issues

1. Local storage limited to ~5-10MB
2. Data not synced across browsers/devices
3. No cloud backup functionality
4. Performance may degrade with 1000+ tasks

## 🚧 Upcoming Features

### Version 1.1 (Planned)
- [ ] Export tasks to CSV/JSON
- [ ] Import tasks from files
- [ ] Task notes and descriptions
- [ ] Subtasks support
- [ ] Drag-and-drop reordering

### Version 2.0 (Future)
- [ ] Cloud synchronization
- [ ] User authentication
- [ ] Team collaboration
- [ ] Mobile apps (iOS/Android)
- [ ] Calendar integration
- [ ] Email notifications

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👏 Acknowledgments

- **VaultofCodes** - Internship program
- **Font Awesome** - Icon library
- **Unsplash** - Placeholder images (if any)
- **Modern CSS** - Design inspiration

## 📞 Support

Need help? Here are your options:

- 📧 Email: support@taskmasterpro.com
- 💬 GitHub Issues: [Report a bug](https://github.com/yourusername/taskmaster-pro/issues)
- 📖 Documentation: See `PRESENTATION.md`

## 🎓 Learning Resources

Built as part of the VaultofCodes Web Development Internship. This project demonstrates:

- Modern JavaScript (ES6+) features
- Responsive web design principles
- Local storage and state management
- Event-driven programming
- CSS animations and transitions
- User experience (UX) best practices

## 📊 Project Stats

- **Lines of Code**: ~1,500+
- **Development Time**: 2-3 days
- **Features**: 15+ major features
- **Browser Support**: 5 major browsers
- **Responsive**: 3 breakpoints

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

## 📝 Changelog

### Version 1.0.0 (June 2026)
- Initial release
- Core task management features
- Dark/Light theme support
- Responsive design
- Local storage implementation
- Search and filter functionality
- Multiple view modes
- Statistics dashboard

---

**Made with ❤️ by [Your Name]**

**VaultofCodes Web Development Internship - Final Project**
