import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header.tsx';
import TopicSelector from './components/TopicSelector.tsx';
import ExplanationView from './components/ExplanationView.tsx';
import QuizView from './components/QuizView.tsx';
import ProblemSolverView from './components/ProblemSolverView.tsx';
import type { ViewState, Topic } from './types';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>({ view: 'topicSelector', topic: null });
  const [theme, setTheme] = useState<Theme>('dark');

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const handleSelectTopic = useCallback((topic: Topic | null, mode: 'explain' | 'quiz' | 'problemSolver') => {
    if (mode === 'explain' && topic) {
      setViewState({ view: 'explanation', topic });
    } else if (mode === 'quiz' && topic) {
      setViewState({ view: 'quiz', topic });
    } else if (mode === 'problemSolver') {
      setViewState({ view: 'problemSolver', topic: null });
    }
  }, []);
  
  const handleBack = useCallback(() => {
    setViewState({ view: 'topicSelector', topic: null });
  }, []);

  const renderContent = () => {
    const { view, topic } = viewState;
    switch (view) {
      case 'explanation':
        return <ExplanationView topic={topic!} onBack={handleBack} />;
      case 'quiz':
        return <QuizView topic={topic!} questions={topic!.quizContent} onBack={handleBack} />;
      case 'problemSolver':
        return <ProblemSolverView onBack={handleBack} />;
      case 'topicSelector':
      default:
        return <TopicSelector onSelectTopic={handleSelectTopic} />;
    }
  };

  const appClasses = useMemo(() => `min-h-screen font-sans ${theme}`, [theme]);

  return (
    <div className={appClasses}>
      <Header onToggleTheme={toggleTheme} theme={theme} />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-slate-600 dark:text-slate-400 text-sm">
        <p>An Interactive Learning Tool for Electrical Machines</p>
      </footer>
    </div>
  );
};

export default App;