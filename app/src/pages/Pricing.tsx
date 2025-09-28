export default function Pricing(){
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">الأسعار</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="text-xl font-semibold">مجاني</h3>
          <ul className="text-sm list-disc pr-6 mt-2">
            <li>3 وصفات يوميًا</li>
            <li>تبديل مكونات محدود</li>
          </ul>
          <button className="btn btn-outline mt-4">ابدأ الآن</button>
        </div>
        <div className="card border-2 border-brand-600">
          <h3 className="text-xl font-semibold">Pro</h3>
          <ul className="text-sm list-disc pr-6 mt-2">
            <li>غير محدود (خلال التجربة)</li>
            <li>خطط أسبوعية تلقائية</li>
            <li>تصدير PDF</li>
          </ul>
          <button className="btn btn-primary mt-4">ابدأ التجربة 7 أيام</button>
        </div>
      </div>
    </div>
  )
}
