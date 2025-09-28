import { SwapButton } from './SwapButton'

export type Recipe = {
  id: string
  title: string
  calories: number
  macros: { protein: number; carbs: number; fat: number }
  ingredients: string[]
  instructions: string
}

export default function RecipeCard({ recipe, onSwap }: { recipe: Recipe; onSwap?: (id: string)=>void }) {
  return (
    <div className="card space-y-3">
      <div className="flex items-start gap-2">
        <h3 className="text-lg font-semibold flex-1">{recipe.title}</h3>
        {onSwap && <SwapButton onClick={()=>onSwap(recipe.id)} />}
      </div>
      <div className="text-sm text-gray-600">
        <p>السعرات: <span className="font-semibold">{recipe.calories}</span></p>
        <p>البروتين: {recipe.macros.protein}g • الكارب: {recipe.macros.carbs}g • الدهون: {recipe.macros.fat}g</p>
      </div>
      <div>
        <h4 className="label mb-1">المكونات</h4>
        <ul className="list-disc pr-6 text-sm">
          {recipe.ingredients.map((i,idx)=> <li key={idx}>{i}</li>)}
        </ul>
      </div>
      <div>
        <h4 className="label mb-1">الطريقة</h4>
        <p className="text-sm leading-6">{recipe.instructions}</p>
      </div>
    </div>
  )
}
