import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { getRecipes } from '../services/firestoreService'; // Optimized in real app to getRecipeById
import { Recipe } from '../types';
import RecipeCard from '../components/RecipeCard';
import { ArrowLeft } from 'lucide-react';

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.uid || !id) return;
      try {
        // In a real optimized app, we would use a direct fetch by ID.
        // Re-using list fetch for MVP simplicity as per service file.
        const allRecipes = await getRecipes(user.uid);
        const found = allRecipes.find(r => r.id === id);
        setRecipe(found || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user?.uid, id]);

  if (loading) return <div className="p-8 text-center">Loading recipe...</div>;
  if (!recipe) return <div className="p-8 text-center">Recipe not found.</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/recipes" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Cookbook
      </Link>
      <RecipeCard recipe={recipe} />
    </div>
  );
};

export default RecipeDetail;