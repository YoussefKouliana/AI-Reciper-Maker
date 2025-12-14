import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { getRecipes } from '../services/firestoreService';
import { Recipe } from '../types';
import { Clock, ChefHat, ArrowRight } from 'lucide-react';

const RecipeList: React.FC = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.uid) return;
      try {
        const data = await getRecipes(user.uid);
        setRecipes(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user?.uid]);

  if (loading) return <div className="p-8 text-center text-slate-500">Loading your cookbook...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">My Cookbook</h1>
      
      {recipes.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
          <p className="text-slate-500 mb-4">You haven't saved any recipes yet.</p>
          <Link to="/dashboard" className="text-emerald-600 font-semibold hover:underline">
            Go to Dashboard to generate one
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <Link 
              key={recipe.id} 
              to={`/recipes/${recipe.id}`}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group flex flex-col"
            >
              <div className="p-1 h-2 bg-emerald-500"></div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {recipe.title}
                </h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-2">{recipe.description}</p>
                
                <div className="mt-auto flex items-center justify-between text-xs text-slate-400">
                  <div className="flex gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {recipe.time.totalMinutes}m
                    </span>
                    <span className="flex items-center gap-1">
                      <ChefHat className="w-3 h-3" /> {recipe.difficulty}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecipeList;