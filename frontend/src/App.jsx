import { useStore } from "./store/useStore"
import Step1 from "./components/Step1"
import Step2 from "./components/Step.2"
import Step3 from "./components/Step3"
import Step4 from "./components/Step4"
import Step5 from "./components/Step5"

export default function App() {
  const step = useStore((s) => s.step)

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-2xl bg-white p-6 border">
        <h1 className="text-xl font-semibold mb-4">Succession Wizard</h1>
        <div className="text-sm mb-4">Étape {step}/5</div>

        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
        {step === 4 && <Step4 />}
        {step === 5 && <Step5 />}
      </div>
    </div>
  )
}