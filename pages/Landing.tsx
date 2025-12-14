import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, ArrowRight, Sparkles } from 'lucide-react';

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 text-emerald-600 font-bold text-xl">
            <ChefHat />
            <span>RecipeMaker</span>
          </div>
          <Link to="/login" className="font-semibold text-slate-600 hover:text-emerald-600">
            Sign In
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Powered by Gemini AI</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
            Turn your fridge into a <br className="hidden md:block"/>
            <span className="text-emerald-600">5-star restaurant</span>.
          </h1>
          
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
            Input the ingredients you have. Get a custom, delicious recipe instantly. 
            Stop wasting food and start cooking creatively.
          </p>
          
          <Link 
            to="/dashboard" 
            className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all hover:scale-105 shadow-xl"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </Link>

          <div className="mt-20 grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                1
              </div>
              <h3 className="font-bold text-lg mb-2">Add Ingredients</h3>
              <p className="text-slate-500">List what you have in your pantry or fridge.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                2
              </div>
              <h3 className="font-bold text-lg mb-2">AI Magic</h3>
              <p className="text-slate-500">Our chef AI concocts a perfect recipe for you.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                3
              </div>
              <h3 className="font-bold text-lg mb-2">Cook & Enjoy</h3>
              <p className="text-slate-500">Follow simple steps and save your favorites.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing;