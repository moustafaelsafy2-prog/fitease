import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export async function exportElementToPdf(el: HTMLElement, filename = 'recipes.pdf'){
  const canvas = await html2canvas(el)
  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF('p','mm','a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const imgWidth = pageWidth
  const imgHeight = canvas.height * imgWidth / canvas.width
  pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, Math.min(imgHeight, pageHeight))
  pdf.save(filename)
}
