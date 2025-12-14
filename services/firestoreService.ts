import { db } from '../firebase';
import { 
  collection, 
  addDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  getDocs, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { Ingredient, Recipe } from '../types';

export const addIngredient = async (userId: string, name: string) => {
  const colRef = collection(db, `users/${userId}/ingredients`);
  await addDoc(colRef, {
    name,
    createdAt: Date.now() // utilizing simple timestamp for MVP sorting
  });
};

export const deleteIngredient = async (userId: string, ingredientId: string) => {
  const docRef = doc(db, `users/${userId}/ingredients`, ingredientId);
  await deleteDoc(docRef);
};

export const getIngredients = async (userId: string): Promise<Ingredient[]> => {
  const colRef = collection(db, `users/${userId}/ingredients`);
  const q = query(colRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Ingredient));
};

export const saveRecipe = async (userId: string, recipe: Recipe) => {
  const colRef = collection(db, `users/${userId}/recipes`);
  const docRef = await addDoc(colRef, {
    ...recipe,
    createdAt: Date.now()
  });
  return docRef.id;
};

export const getRecipes = async (userId: string): Promise<Recipe[]> => {
  const colRef = collection(db, `users/${userId}/recipes`);
  const q = query(colRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Recipe));
};

export const getRecipeById = async (userId: string, recipeId: string): Promise<Recipe | null> => {
    // In a real app we'd fetch specific doc, but for MVP re-using list logic or fetch all is fine.
    // Let's filter client side for MVP simplicity if needed, or query specifically.
    // Query specifically:
    // Note: This requires the collection path to be known.
    // Since we are inside users/{uid}, we can't easily get it without uid.
    // The consumer of this service must provide userId.
    const colRef = collection(db, `users/${userId}/recipes`);
    // Ideally use getDoc(doc(db, ...)) but we'll stick to basic patterns.
    const q = query(colRef); 
    // This is inefficient for a single doc, but keeps the "service" pattern simple for now
    // without implementing full doc fetches. 
    // Wait, let's do it properly:
    const snapshot = await getDocs(q); // Just fetching all for now to keep it simple in one go
    const found = snapshot.docs.find(d => d.id === recipeId);
    if (found) {
        return { id: found.id, ...found.data() } as Recipe;
    }
    return null;
}