import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../auth';
import { ChefHat, LogOut, LayoutDashboard, BookOpen } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path 
    ? "bg-emerald-100 text-emerald-800" 
    : "text-slate-600 hover:bg-slate-50";

  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar / Mobile Header */}
      <aside className="w-full md:w-64 bg-white border-b md:border-r border-slate-200 flex-shrink-0">
        <div className="p-6 border-b border-slate-100">
          <Link to="/" className="flex items-center gap-2 text-emerald-600 font-bold text-xl">
            <ChefHat />
            <span>RecipeMaker</span>
          </Link>
        </div>
        
        <nav className="p-4 space-y-1 flex md:block overflow-x-auto md:overflow-visible">
          <Link
            to="/dashboard"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/dashboard')}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link
            to="/recipes"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/recipes')}`}
          >
            <BookOpen className="w-5 h-5" />
            My Recipes
          </Link>
          
          <div className="md:pt-8 md:mt-8 md:border-t md:border-slate-100">
             <button
              onClick={() => signOut()}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors text-left"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-6 md:p-12">
          {children}
        </div>
      </main>
    </div>
  );
};