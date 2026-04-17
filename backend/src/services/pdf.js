const { PDFDocument, StandardFonts } = require("pdf-lib")

async function generatePDF(data) {
  const pdf = await PDFDocument.create()
  const page = pdf.addPage()

  const font = await pdf.embedFont(StandardFonts.Helvetica)

  page.drawText("Succession - Dossier Officiel", {
    x: 50,
    y: 750,
    size: 18,
    font
  })

  page.drawText(JSON.stringify(data, null, 2), {
    x: 50,
    y: 700,
    size: 10,
    font
  })

  const bytes = await pdf.save()

  return bytes
}

module.exports = {
  generatePDF
}