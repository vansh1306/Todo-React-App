# React Pro Todo App

A sleek, modern, Mac-inspired Todo application built with React, Vite, and TypeScript. Experience a premium frosted-glass (glassmorphism) design packed with powerful task-management features.

![UI Sneak Peek](reference2.mp4) *(Reference Video)*

## ✨ Features

- **Mac-Inspired UI**: Beautiful frosted glass panels, deep background blurs (`backdrop-filter: blur(24px)`), and rich drop shadows mimicking a macOS dark mode aesthetic.
- **Quick-Add Flow**: A clean, streamlined input field to rapidly type and add tasks.
- **Inline Advanced Options**: Easily set the Priority and Deadline for your tasks directly inline with zero clutter.
- **Task Prioritization**:
  - Mac-style segmented controls to assign **Normal**, **Medium**, or **High** priority.
  - Tasks visually display stylish hashtag badges (`# High`, `# Medium`) with color-coded dots.
- **Time-Bounded Deadlines**:
  - Assign explicit dates and times for tasks.
  - Features a dynamic, self-updating Time Indicator right beneath the task title.
  - Color-coded urgency alerts: 
    - 🟢 **Green**: Relax, > 2 hours left.
    - 🟡 **Yellow**: Attention, < 2 hours left.
    - 🔴 **Red**: Urgent/Overdue, < 15 minutes left!
- **Sleek Task Items**: Custom hollow circular checkboxes that elegantly fill with a cyan accent when a task is completed.
- **Task Filtering**: Quickly toggle between viewing "All" tasks and "High Priority" tasks.

## 🛠️ Built With

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Custom CSS (Vanilla + Glassmorphism)
- **Icons**: Lucide React (`lucide-react`)

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/vansh1306/Todo-React-App.git
   cd "Todo-React-App"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
