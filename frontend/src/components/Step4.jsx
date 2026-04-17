import { useState } from "react"
import { useStore } from "../store/useStore"

export default function Step4() {
  const setStep = useStore((s) => s.setStep)
  const updateForm = useStore((s) => s.updateForm)

  const [nom, setNom] = useState("")
  const [email, setEmail] = useState("")

  return (
    <div className="space-y-3">
      <input className="border p-2 w-full" placeholder="Nom" onChange={(e)=>setNom(e.target.value)} />
      <input className="border p-2 w-full" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />

      <button
        className="bg-black text-white px-4 py-2"
        onClick={() => {
          updateForm("declarant", { nom, email })
          setStep(5)
        }}
      >
        Suivant
      </button>
    </div>
  )
}