const router = require("express").Router()
const auth = require("../middleware/auth")
const { generatePDF } = require("../services/pdf")
const { sendEmail } = require("../services/email")

// GET PDF (protégé)
router.get("/:id", auth, async (req, res) => {
  try {
    const fakeData = {
      defunt: { nom: "Dupont", prenom: "Jean" },
      total: 10000
    }

    const pdf = await generatePDF(fakeData)

    // envoi email automatique
    await sendEmail("client@mail.com", Buffer.from(pdf))

    res.setHeader("Content-Type", "application/pdf")
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=succession.pdf"
    )

    res.send(Buffer.from(pdf))
  } catch (err) {
    res.status(500).json({ message: "Erreur PDF" })
  }
})

module.exports = router