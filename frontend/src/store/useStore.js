import { create } from "zustand"

export const useStore = create((set) => ({
  step: 1,
  form: {
    defunt: {},
    heritiers: [],
    actifs: [],
    declarant: {}
  },

  setStep: (step) => set({ step }),

  updateForm: (section, data) =>
    set((state) => ({
      form: { ...state.form, [section]: data }
    }))
}))