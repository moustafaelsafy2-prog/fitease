import { create } from 'zustand'
import type { Recipe } from '@/components/RecipeCard'

type RecipesState = { recipes: Recipe[]; setRecipes: (r: Recipe[])=>void }

export const useRecipesStore = create<RecipesState>((set)=>({
  recipes: [],
  setRecipes: (recipes)=> set({ recipes })
}))
