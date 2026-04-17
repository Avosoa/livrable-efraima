const router = require("express").Router()
const { PDFDocument, StandardFonts } = require("pdf-lib")

router.get("/", async (req,res)=>{
  const pdf = await PDFDocument.create()
  const page = pdf.addPage()

  const font = await pdf.embedFont(StandardFonts.Helvetica)

  page.drawText("Succession Document", {
    x: 50,
    y: 700,
    size: 20,
    font
  })

  const bytes = await pdf.save()

  res.setHeader("Content-Type","application/pdf")
  res.send(Buffer.from(bytes))
})

module.exports = router