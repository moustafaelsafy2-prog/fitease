export default function MacroBar({ protein, carbs, fat }: { protein: number; carbs: number; fat: number }) {
  const total = Math.max(protein + carbs + fat, 1)
  const p = (protein/total)*100
  const c = (carbs/total)*100
  const f = (fat/total)*100
  return (
    <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden flex">
      <div className="h-full bg-brand-700" style={{width:`${p}%`}} title={`Protein ${protein}g`} />
      <div className="h-full bg-brand-500" style={{width:`${c}%`}} title={`Carbs ${carbs}g`} />
      <div className="h-full bg-brand-300" style={{width:`${f}%`}} title={`Fat ${fat}g`} />
    </div>
  )
}
