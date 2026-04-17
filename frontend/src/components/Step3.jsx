import { useState } from "react"
import { useStore } from "../store/useStore"

export default function Step3() {
  const setStep = useStore((s) => s.setStep)
  const updateForm = useStore((s) => s.updateForm)

  const [type, setType] = useState("livret")
  const [value, setValue] = useState(0)

  return (
    <div className="space-y-3">
      <select
        className="border p-2 w-full"
        onChange={(e) => setType(e.target.value)}
      >
        <option value="livret">Livret bancaire</option>
        <option value="immobilier">Bien immobilier</option>
        <option value="vehicule">Véhicule</option>
      </select>

      <input
        type="number"
        className="border p-2 w-full"
        placeholder="Valeur"
        onChange={(e) => setValue(e.target.value)}
      />

      <button
        className="bg-black text-white px-4 py-2"
        onClick={() => {
          updateForm("actifs", [{ type, value }])
          setStep(4)
        }}
      >
        Suivant
      </button>
    </div>
  )
}