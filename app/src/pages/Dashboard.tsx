import { useEffect, useRef, useState } from 'react'
import { useRecipesStore } from '@/store/recipesStore'
import RecipeCard from '@/components/RecipeCard'
import MacroBar from '@/components/MacroBar'
import { generateRecipes, swapIngredient } from '@/lib/api'
import { exportElementToPdf } from '@/lib/pdf'

export default function Dashboard() {
  const { recipes, setRecipes } = useRecipesStore()
  const [loading, setLoading] = useState(false)
  const printRef = useRef<HTMLDivElement>(null)

  const fetchRecipes = async () => {
    setLoading(true)
    try {
      const res = await generateRecipes({ count: 3 })
      setRecipes(res)
    } finally { setLoading(false) }
  }

  useEffect(() => { if (!recipes.length) fetchRecipes() }, [])

  const handleSwap = async (id: string) => {
    const swapped = await swapIngredient(id)
    setRecipes(recipes.map(r => r.id === id ? swapped : r))
  }

  const totals = recipes.reduce((acc, r)=>({
    calories: acc.calories + r.calories,
    protein: acc.protein + r.macros.protein,
    carbs: acc.carbs + r.macros.carbs,
    fat: acc.fat + r.macros.fat,
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 })

  return (
    <div className="space-y-6" ref={printRef}>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
        <button className="btn btn-outline" onClick={fetchRecipes} disabled={loading}>{loading ? 'يتم التوليد...' : 'توليد وصفات'}</button>
        <button className="btn btn-primary" onClick={()=> printRef.current && exportElementToPdf(printRef.current!)}>تصدير PDF</button>
      </div>
      <div className="card">
        <p className="label mb-2">ملخص الماكروز اليومي</p>
        <MacroBar protein={totals.protein} carbs={totals.carbs} fat={totals.fat} />
        <p className="text-sm text-gray-600 mt-2">السعرات: {totals.calories}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {recipes.map(r => <RecipeCard key={r.id} recipe={r} onSwap={handleSwap} />)}
      </div>
    </div>
  )
}
