import { useState } from "react"
import { useStore } from "../store/useStore"

export default function Step2() {
  const setStep = useStore((s) => s.setStep)
  const updateForm = useStore((s) => s.updateForm)

  const [birth, setBirth] = useState("")

  const age = birth ? new Date().getFullYear() - new Date(birth).getFullYear() : null

  return (
    <div className="space-y-3">
      <input type="date" className="border p-2 w-full" onChange={e=>setBirth(e.target.value)} />

      {age !== null && age < 18 && (
        <div className="border p-2 text-sm text-red-600">
          Héritier mineur
        </div>
      )}

      <button className="bg-black text-white px-4 py-2"
        onClick={() => {
          updateForm("heritiers", [{ birth }])
          setStep(3)
        }}
      >Suivant</button>
    </div>
  )
}