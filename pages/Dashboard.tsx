import React, { useState, useEffect } from 'react';
import { useAuth } from '../auth';
import { addIngredient, deleteIngredient, getIngredients, saveRecipe } from '../services/firestoreService';
import { generateRecipeFromIngredients } from '../services/geminiService';
import { Ingredient, Recipe } from '../types';
import RecipeCard from '../components/RecipeCard';
import { Plus, Trash2, Wand2, Loader2 } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [newIngredient, setNewIngredient] = useState('');
  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.uid) {
      loadIngredients();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  const loadIngredients = async () => {
    if (!user?.uid) return;
    setLoading(true);
    try {
      const data = await getIngredients(user.uid);
      setIngredients(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load ingredients");
    } finally {
      setLoading(false);
    }
  };

  const handleAddIngredient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIngredient.trim() || !user?.uid) return;
    
    try {
      await addIngredient(user.uid, newIngredient.trim());
      setNewIngredient('');
      loadIngredients();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteIngredient = async (id: string) => {
    if (!user?.uid) return;
    try {
      await deleteIngredient(user.uid, id);
      setIngredients(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleGenerate = async () => {
    if (ingredients.length === 0) {
      setError("Please add some ingredients first!");
      return;
    }
    
    setGenerating(true);
    setError(null);
    setGeneratedRecipe(null);

    try {
      const ingredientNames = ingredients.map(i => i.name);
      const recipe = await generateRecipeFromIngredients(ingredientNames);
      setGeneratedRecipe(recipe);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate recipe. Check your API key or try again.");
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveRecipe = async () => {
    if (!user?.uid || !generatedRecipe) return;
    setSaving(true);
    try {
      await saveRecipe(user.uid, generatedRecipe);
      // Optional: Redirect or show toast
      alert("Recipe saved successfully!");
    } catch (err) {
      console.error(err);
      setError("Failed to save recipe");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Kitchen Dashboard</h1>
        <p className="text-slate-500 mt-2">Manage your fridge and cook something amazing.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Ingredients */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
              In Your Fridge
            </h2>
            
            <form onSubmit={handleAddIngredient} className="flex gap-2 mb-4">
              <input
                type="text"
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
                placeholder="e.g. Eggs, Spinach..."
                className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <button
                type="submit"
                className="bg-emerald-600 text-white p-2 rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </form>

            {loading ? (
              <div className="text-center py-4 text-slate-400">Loading...</div>
            ) : ingredients.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm bg-slate-50 rounded-lg border border-dashed border-slate-200">
                Your fridge is empty.
              </div>
            ) : (
              <ul className="space-y-2 max-h-[400px] overflow-y-auto">
                {ingredients.map(ing => (
                  <li key={ing.id} className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-lg group">
                    <span className="text-slate-700">{ing.name}</span>
                    <button
                      onClick={() => handleDeleteIngredient(ing.id)}
                      className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 pt-6 border-t border-slate-100">
              <button
                onClick={handleGenerate}
                disabled={generating || ingredients.length === 0}
                className="w-full bg-slate-900 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
              >
                {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
                {generating ? 'Dreaming up recipe...' : 'Generate Recipe'}
              </button>
              {error && (
                <p className="mt-3 text-red-500 text-xs text-center">{error}</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Recipe Result */}
        <div className="lg:col-span-2">
          {generatedRecipe ? (
            <RecipeCard 
              recipe={generatedRecipe} 
              onSave={handleSaveRecipe}
              isSaving={saving}
              showSaveButton={true}
            />
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
              <ChefHat className="w-16 h-16 mb-4 opacity-20" />
              <p>Add ingredients and click generate to start cooking!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Helper for the empty state icon
function ChefHat(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
      <line x1="6" x2="18" y1="17" y2="17" />
    </svg>
  );
}

export default Dashboard;