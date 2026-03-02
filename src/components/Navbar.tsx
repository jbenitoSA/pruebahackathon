import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 md:px-20 py-4 bg-background-light dark:bg-background-dark sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-4 text-primary">
        <div className="size-8">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd"></path>
            <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd"></path>
          </svg>
        </div>
        <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">IES San Alberto Magno</h2>
      </Link>
      
      <nav className="hidden md:flex items-center gap-8">
        <Link to="/" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors">Home</Link>
        <Link to="/schedule" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors">Schedule</Link>
        <Link to="/register" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors">Rules</Link>
        <a href="#" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors">FAQ</a>
        <Link to="/register" className="bg-primary text-white rounded-lg px-6 py-2 text-sm font-bold hover:opacity-90 transition-opacity">
          Register Now
        </Link>
      </nav>

      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-900 dark:text-white">
        {isOpen ? <X /> : <Menu />}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4 md:hidden">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-300 hover:text-primary text-sm font-medium">Home</Link>
          <Link to="/schedule" onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-300 hover:text-primary text-sm font-medium">Schedule</Link>
          <Link to="/register" onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-300 hover:text-primary text-sm font-medium">Rules</Link>
          <a href="#" className="text-slate-600 dark:text-slate-300 hover:text-primary text-sm font-medium">FAQ</a>
          <Link to="/register" onClick={() => setIsOpen(false)} className="bg-primary text-white rounded-lg px-6 py-2 text-sm font-bold text-center">
            Register Now
          </Link>
        </div>
      )}
    </header>
  );
}
