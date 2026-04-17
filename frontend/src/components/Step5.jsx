import { api } from "../services/api"
import { loadStripe } from "@stripe/stripe-js"
import { useStore } from "../store/useStore"

const stripePromise = loadStripe("pk_test_xxxxx")

export default function Step5() {
  const form = useStore((s) => s.form)

  const pay = async () => {
    const stripe = await stripePromise

    const res = await api.post("/payment/create-intent")

    await stripe.confirmCardPayment(res.data.clientSecret)
  }

  const downloadPdf = async () => {
    const res = await api.get("/pdf", {
      responseType: "blob"
    })

    const url = window.URL.createObjectURL(new Blob([res.data]))
    const a = document.createElement("a")
    a.href = url
    a.download = "succession.pdf"
    a.click()
  }

  return (
    <div className="space-y-4">
      <pre className="text-xs border p-2">
        {JSON.stringify(form, null, 2)}
      </pre>

      <button
        className="bg-black text-white px-4 py-2 w-full"
        onClick={pay}
      >
        Procéder au paiement
      </button>

      <button
        className="border px-4 py-2 w-full"
        onClick={downloadPdf}
      >
        Télécharger PDF
      </button>
    </div>
  )
}