import React from 'react';
import { Recipe } from '../types';
import { Clock, Users, ChefHat, Save } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onSave?: () => void;
  isSaving?: boolean;
  showSaveButton?: boolean;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSave, isSaving, showSaveButton = false }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-emerald-600 p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">{recipe.title}</h2>
        <p className="opacity-90">{recipe.description}</p>
      </div>
      
      <div className="p-6">
        <div className="flex flex-wrap gap-4 mb-6 text-sm text-slate-600">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.time.totalMinutes} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{recipe.servings} servings</span>
          </div>
          <div className="flex items-center gap-1">
            <ChefHat className="w-4 h-4" />
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold
              ${recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : 
                recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                'bg-red-100 text-red-700'}`}>
              {recipe.difficulty}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-slate-900 mb-3 border-b pb-2">Ingredients</h3>
            <div className="mb-4">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">From Your Fridge</span>
              <ul className="list-disc list-inside mt-2 space-y-1 text-slate-700">
                {recipe.providedIngredients.map((ing, idx) => (
                  <li key={idx}>{ing}</li>
                ))}
              </ul>
            </div>
            {recipe.staplesOptional.length > 0 && (
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pantry Staples</span>
                <ul className="list-disc list-inside mt-2 space-y-1 text-slate-500">
                  {recipe.staplesOptional.map((ing, idx) => (
                    <li key={idx}>{ing}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-3 border-b pb-2">Instructions</h3>
            <ol className="list-decimal list-outside ml-4 space-y-3 text-slate-700">
              {recipe.steps.map((step, idx) => (
                <li key={idx} className="pl-1">{step}</li>
              ))}
            </ol>
          </div>
        </div>

        {recipe.tips.length > 0 && (
          <div className="mt-8 bg-amber-50 p-4 rounded-lg border border-amber-100">
            <h4 className="font-semibold text-amber-800 mb-2 text-sm uppercase">Chef's Tips</h4>
            <ul className="space-y-1 text-amber-900 text-sm">
              {recipe.tips.map((tip, idx) => (
                <li key={idx}>• {tip}</li>
              ))}
            </ul>
          </div>
        )}

        {showSaveButton && onSave && (
          <div className="mt-8 flex justify-end">
            <button
              onClick={onSave}
              disabled={isSaving}
              className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800 disabled:opacity-50 transition-colors"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving...' : 'Save Recipe'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;