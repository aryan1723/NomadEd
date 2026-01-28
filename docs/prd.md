# NomadEd Requirements Document

## 1. Application Overview

### 1.1 Application Name
NomadEd

### 1.2 Application Description
A comprehensive dual-interface web application for online learning management specially designed for nomad and Gujjar community, featuring separate portals for students and administrators. The system enables course content delivery, real-time progress tracking, assessments, personalized learning experiences, AI-powered chatbot assistance, multi-language support, and advanced analytics.

### 1.3 Technology Stack
- Frontend: React\n- Backend: Node.js\n- Database: MongoDB
- AI Integration: Gemini API (Key: AIzaSyCr5mMBPMbVWMRA2ncWvqkxb7RbK7Fr8Zg)
\n## 2. Landing Page

### 2.1 Landing Page Overview
A professional educational landing page serving as the entry point for NomadEd platform, designed to welcome students and showcase the platform's value proposition.\n
### 2.2 Landing Page Sections

#### 2.2.1 Hero Section
- Large hero banner with educational imagery relevant to nomad and Gujjar community
- Platform tagline emphasizing accessible education for nomadic learners
- Prominent call-to-action buttons:'Get Started' and 'Learn More'
- Brief introductory text highlighting platform mission\n
#### 2.2.2 Features Showcase
- Grid layout displaying key platform features with icons:\n  - Interactive video lectures
  - Comprehensive e-book library
  - AI-powered learning assistant
  - Progress tracking and analytics
  - Multi-language support
  - Offline learning capability
- Each feature with short description and visual icon

#### 2.2.3 How It Works
- Step-by-step visual guide showing:\n  - Step 1: Register and create account
  - Step 2: Access learning materials
  - Step 3: Track your progress
  - Step 4: Achieve your goals
- Clean numbered layout with illustrations

#### 2.2.4 Student Success Stories
- Testimonial section with quotes from successful learners
- Profile images and names (placeholder or real)
- Achievement highlights and learning outcomes

#### 2.2.5 Statistics Section
- Key metrics displayed prominently:\n  - Total registered students
  - Hours of content available
  - Courses completed
  - Average satisfaction rating
- Animated counters for visual impact

#### 2.2.6 Call-to-Action Section
- Secondary CTA encouraging immediate registration
- Emphasis on free access or trial period
- Visual button leading to registration page

#### 2.2.7 Footer
- Quick links: About Us, Contact, Privacy Policy, Terms of Service
- Social media icons\n- Copyright information
- Language selector for multi-language support

### 2.3 Landing Page Navigation
- Fixed top navigation bar with:
  - NomadEd logo
  - Navigation links: Home, Features, About, Contact
  - Login and Sign Up buttons
- Smooth scroll to sections on same page
- Mobile-responsive hamburger menu

## 3. Core Features

### 3.1 Authentication System
- User registration and login functionality
- Separate authentication flows for admin and user roles
- Session management and authorization
- Password recovery and reset functionality
- Remember me option for persistent login

### 3.2 User Interface
\n#### 3.2.1 Navigation Bar
- Application name display with logo
- Sync to Cloud button: synchronizes local data to MongoDB when online with visual sync status indicator
- Dark mode toggle: switches between light and dark themes with smooth animation
- Notification bell: displays alerts for new remarks, quiz results, and system updates
- Profile button: access to user profile settings (name editing, avatar upload, account details, preferences)

#### 3.2.2 Enhanced Dashboard
- Progress visualization box featuring:
  - Interactive charts and analytics displaying learning progress with drill-down capability
  - Day streak counter with automatic tracking: counts consecutive days of platform usage, resets if a day is missed, displays streak history and longest streak record
  - Study time clock with automatic tracking: records total time spent on lectures, e-books, quizzes, and notes, displays daily, weekly, and monthly statistics, shows time breakdown by activity type
  - Visual representation of completed activities with percentage completion
  - Achievement badges for milestones (7-day streak, 30-day streak, 100hours studied, etc.)
  - Weekly learning goals with progress bars
- AI Chatbot: intelligent assistant powered by Gemini API for learning support and queries with conversation history
- Language Translator: real-time translation tool powered by Gemini API supporting multiple languages for nomad and Gujjar community
- Quick access shortcuts to recent activities\n- Personalized learning recommendations based on progress\n
#### 3.2.3 Enhanced Todo List
- Create, read, update, and delete tasks with real-time updates (no page refresh required)
- Automatic synchronization: tasks added in todo list instantly appear in Tasks tab without manual refresh
- Priority levels (High, Medium, Low) with color coding\n- Due date and time settings with reminders
- Task categories and tags for organization
- Drag-and-drop reordering\n- Completion status with checkboxes
- Database synchronization for task persistence
- Display on main dashboard with filtering options
- Task statistics showing completed vs pending tasks

#### 3.2.4 Remarks Side Panel
- Dedicated remarks section in side panel navigation
- Alert badge indicator appears when new remarks are received from admin
- Clicking remarks option opens dialog box displaying all remarks\n- Each remark shows:\n  - Sender (admin name)
  - Timestamp
  - Priority level (if applicable)
  - Remark content
- Student can close dialog after reading
- Remarks remain accessible for future reference
- Mark as read functionality to clear alert badge
- Search and filter remarks by date or priority

### 3.3 Learning Modules

#### 3.3.1 Lectures
- Display list of lectures uploaded by admin with thumbnail previews
- Support two video types:\n  - Iframe embedded videos (for external links)
  - Direct video uploads\n- Video playback with controls: play/pause, speed adjustment, quality selection
- Automatic time tracking: records watch duration and updates study time clock in real-time
- 'Mark as Complete' button beside each video
- Completion status synced to database automatically
- Progress reflected in dashboard analytics instantly
- Total study time updates immediately upon marking lecture as complete
- Bookmarking feature to save specific timestamps
- Comments section for student discussions
- Related lectures suggestions\n
**Pre-loaded Sample Lectures for Primary Students:**
- English Poems:\n  - Twinkle Twinkle Little Star (video)
  - Humpty Dumpty (video)
  - Jack and Jill (video)
- Basic Mathematics:
  - Counting Numbers1-10 (video)
  - Simple Addition (video)
  - Basic Shapes (video)
- Science:\n  - Parts of a Plant (video)
  - Water Cycle for Kids (video)
  - Animals and Their Homes (video)

#### 3.3.2 E-books
- List of e-books uploaded by admin with cover images
- In-platform reading capability with adjustable font size and background color
- Reading time tracking: automatically records time spent reading and updates study time clock
- 'Mark as Read' button with progress percentage
- Reading status tracked in database and dashboard in real-time
- Bookmark and highlight functionality
- Search within e-book content
- Reading history and resume from last position
\n#### 3.3.3 Quiz\n- Interactive quiz interface with timer\n- Multiple question types: multiple choice, true/false, fill-in-the-blank\n- Immediate result display upon completion with detailed explanations
- Quiz time tracking: records time spent on quizzes and updates study time clock\n- Quiz scores uploaded to dashboard analytics automatically
- Performance history with score trends
- Retry option for failed quizzes
- Leaderboard showing top performers
- Admin-created quiz content

#### 3.3.4 Notebook
- Create and save notes as text files with rich text formatting
- Dual storage: local device and database with automatic sync
- CRUD operations: add, view, edit, and delete notes with real-time updates
- Note time tracking: records time spent writing notes and updates study time clock
- Access to previously saved notes with search functionality
- Note retrieval and management interface
- Organize notes by folders and tags
- Share notes with other students (optional)
- Export notes as PDF or text files

### 3.4 AI-Powered Features

#### 3.4.1 Enhanced Chatbot
- Powered by Gemini API using API key: AIzaSyCr5mMBPMbVWMRA2ncWvqkxb7RbK7Fr8Zg
- Provides learning assistance and answers student queries
- Context-aware responses based on course content and user progress
- Available on student dashboard with expandable chat window
- Supports conversational interaction with message history
- Integrates with Gemini API for natural language processing and intelligent responses
- Suggested questions based on current learning module
- Voice input option for queries
- Save important chat responses to notebook\n\n#### 3.4.2 Language Translator
- Real-time translation functionality powered by Gemini API
- Uses API key: AIzaSyCr5mMBPMbVWMRA2ncWvqkxb7RbK7Fr8Zg
- Supports multiple languages relevant to nomad and Gujjar community
- Integrated into student dashboard with quick access button
- Translates course content, interface text, and user inputs
- Leverages Gemini API for accurate and contextual translations
- Text-to-speech for translated content
- Translation history and favorites
\n### 3.5 New Features

#### 3.5.1 Study Timer and Tracking System
- Automatic time tracking across all learning activities:\n  - Lecture viewing time recorded automatically during video playback
  - E-book reading time tracked when e-book viewer is active
  - Quiz completion time recorded from start to submission
  - Note-taking time tracked when notebook is in use
- Real-time updates to study time clock on dashboard without page refresh
- Total time updates immediately when lecture is marked as complete
- Daily, weekly, and monthly time statistics with visual graphs
- Time breakdown by activity type (lectures, e-books, quizzes, notes)
- Study session history with detailed logs
- Idle time detection to ensure accurate tracking

#### 3.5.2 Day Streak System
- Automatic streak tracking:\n  - Counts consecutive days when user logs in and completes at least one learning activity
  - Streak increments at midnight if activity requirement is met
  - Streak resets to zero if a day is missed
- Streak display on dashboard with flame icon and current count
- Streak statistics:\n  - Current streak\n  - Longest streak record
  - Total active days
  - Streak calendar view showing active days
- Streak freeze feature: allows one'freeze day' per week to maintain streak if user cannot access platform
- Streak milestones with achievement badges (7-day, 30-day, 100-day,365-day)
- Push notifications to remind users to maintain streak

#### 3.5.3 Real-time Task Updates
- WebSocket or polling implementation for instant task synchronization
- Tasks added in todo list automatically appear in Tasks tab without page refresh
- Real-time updates across all open tabs and devices
- Visual notification when new task is added or updated
- Optimistic UI updates for immediate feedback
\n#### 3.5.4 Gamification System
- Points system: earn points for completing lectures, reading e-books, passing quizzes, maintaining streaks
- Achievement badges for various milestones
- Leaderboard with weekly and all-time rankings
- Levels and ranks based on accumulated points
- Rewards and unlockables for reaching specific goals

#### 3.5.5 Social Learning Features
- Study groups: create or join groups for collaborative learning
- Discussion forums for each course module
- Peer-to-peer messaging system
- Share progress and achievements with community
- Collaborative note-taking and study sessions
\n#### 3.5.6 Advanced Analytics
- Detailed learning analytics dashboard:\n  - Time spent per subject/module
  - Quiz performance trends
  - Completion rates\n  - Learning pace analysis
  - Strengths and weaknesses identification
- Predictive analytics for performance forecasting
- Personalized study recommendations based on analytics
- Export analytics reports as PDF\n
#### 3.5.7 Calendar and Schedule
- Integrated calendar showing:
  - Upcoming quiz deadlines
  - Scheduled lectures\n  - Task due dates
  - Study sessions
- Daily, weekly, and monthly views
- Sync with external calendars (Google Calendar, Outlook)\n- Reminders and notifications for scheduled events

#### 3.5.8 Resource Library
- Centralized repository of additional learning resources\n- External links to relevant articles, videos, and websites
- User-contributed resources with rating system
- Search and filter functionality\n- Bookmark favorite resources
\n### 3.6 Admin Interface

#### 3.6.1 Enhanced User Management
- Add and remove users with bulk operations
- View comprehensive user data with advanced filtering
- Access all feature usage statistics and analytics
- User activity logs and engagement metrics
- Send individual or bulk messages to users
- User role management and permissions
- Delete user day streak: admin can reset individual user's streak count to zero
- Reset user total study time: admin can clear or adjust user's accumulated study time
\n#### 3.6.2 Enhanced Content Management
- Upload lectures with video type selection and metadata (title, description, tags, difficulty level)
- Upload e-books with cover images and descriptions
- Create and manage quizzes with question bank\n- Schedule content release dates
- Content versioning and updates
- Content analytics: views, completion rates, ratings
\n#### 3.6.3 Advanced Progress Monitoring
- View individual student progress across all modules with detailed breakdowns
- Real-time dashboard showing class-wide statistics
- Send remarks to students with priority levels
- Remarks sent by admin trigger alert badge in student's side panel
- Remarks displayed as openable dialog box on student interface
- Students can close and reopen remarks anytime for reference
- Generate progress reports for individual students or entire class
- Identify at-risk students based on engagement metrics
- Track study time and streak data for all users

#### 3.6.4 System Configuration
- Customize platform settings and preferences
- Manage AI chatbot responses and training data
- Configure notification settings\n- Set up gamification rules and rewards
- Manage language options for translator
\n## 4. Data Synchronization
- Offline-first architecture with local storage
- Real-time cloud sync functionality when internet connection is available
- Automatic conflict resolution for data synchronization
- Background sync for seamless user experience
- Sync status indicator showing last sync time
- Manual sync trigger option\n
## 5. Enhanced Design Style

### 5.1 Color Scheme
- Primary color: Deep blue (#2C3E50) for professionalism and focus
- Secondary color: Bright teal (#1ABC9C) for interactive elements and progress indicators
- Accent color: Vibrant orange (#E67E22) for notifications and call-to-action buttons
- Success color: Fresh green (#27AE60) for completed tasks and achievements
- Warning color: Warm amber (#F39C12) for reminders and alerts
- Light mode background: Clean white (#FFFFFF) with soft gray accents (#F8F9FA)
- Dark mode background: Charcoal (#1E1E1E) with muted highlights (#2D2D2D)

### 5.2 Visual Details
- Rounded corners (12px border-radius) for cards and buttons with consistent styling
- Layered shadows (0-4px 12px rgba(0,0,0,0.15)) for depth and visual hierarchy
- Modern line icons with micro-interactions and hover effects
- Smooth transitions (0.3s cubic-bezier) for theme switching, page navigation, and interactions
- Gradient overlays on hero sections and feature cards\n- Animated progress bars and counters with easing effects
- Glassmorphism effects for modal dialogs and floating elements

### 5.3 Layout\n- Card-based layout with consistent24px spacing and visual breathing room
- Responsive grid system (12-column) adapting seamlessly to mobile, tablet, and desktop
- Fixed top navigation bar with blur effect and clear visual separation
- Dashboard widgets arranged in priority order with drag-and-drop customization
- Sidebar navigation for quick access to main modules (collapsible on mobile)
- Floating action buttons for frequently used features\n- Sticky elements for important information during scrolling
- Chatbot and translator widgets integrated as expandable panels on student dashboard
- Skeleton loading screens for better perceived performance
- Empty states with helpful illustrations and guidance

### 5.4 Landing Page Design
- Professional educational aesthetic with warm, welcoming color palette
- High-quality imagery showcasing diverse nomadic learners
- Clear typography hierarchy with readable fonts (18px body text minimum)
- Generous whitespace for clean, uncluttered appearance
- Smooth scroll animations and parallax effects
- Mobile-first responsive design ensuring perfect display on all devices
- Fast loading times with optimized images and lazy loading