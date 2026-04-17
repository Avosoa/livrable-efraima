const router = require("express").Router()
const auth = require("../middleware/auth")

// sauvegarde wizard
router.post("/save", auth, async (req, res) => {
  try {
    const data = req.body

    // normalement Prisma ici
    res.json({
      message: "Succession sauvegardée",
      data
    })
  } catch (err) {
    res.status(500).json({ message: "Erreur sauvegarde" })
  }
})

// récupérer wizard
router.get("/:id", auth, async (req, res) => {
  try {
    res.json({
      id: req.params.id,
      data: {}
    })
  } catch (err) {
    res.status(500).json({ message: "Erreur récupération" })
  }
})

module.exports = router