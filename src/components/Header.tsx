import { Sparkles } from 'lucide-react';
import '../styles/Header.css';

export function Header() {
    return (
        <header className="header-container animate-slide-up">
            <div className="flex-center mb-4">
                <div className="glass-panel header-icon-wrapper">
                    <Sparkles className="neon-text" color="var(--accent-purple)" size={32} />
                </div>
            </div>
            <h1 className="text-gradient header-title">Clarity</h1>
            <p className="header-subtitle">
                Stay organized and focused. Add your tasks below to build your standard todo list and track your progress natively.
            </p>
        </header>
    );
}
