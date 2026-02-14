import { useState } from "react";
import { X, Ruler, ChevronRight } from "lucide-react";

interface SizeQuizProps {
  open: boolean;
  onClose: () => void;
  sizes: string[];
  onSelectSize: (size: string) => void;
}

type Gender = "male" | "female" | "kids";

const SizeQuiz = ({ open, onClose, sizes, onSelectSize }: SizeQuizProps) => {
  const [step, setStep] = useState(0);
  const [gender, setGender] = useState<Gender | null>(null);
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<string | null>(null);

  if (!open) return null;

  const hasKidsSizes = sizes.some((s) => s.includes("Y"));

  const recommendSize = () => {
    if (hasKidsSizes) {
      const h = parseInt(height);
      if (h <= 95) return sizes.find((s) => s.includes("2-3")) || sizes[0];
      if (h <= 105) return sizes.find((s) => s.includes("3-4")) || sizes[0];
      if (h <= 115) return sizes.find((s) => s.includes("4-5")) || sizes[1];
      if (h <= 125) return sizes.find((s) => s.includes("5-6")) || sizes[2];
      if (h <= 135) return sizes.find((s) => s.includes("6-7")) || sizes[3];
      return sizes.find((s) => s.includes("7-8") || s.includes("8-9")) || sizes[sizes.length - 1];
    }
    if (sizes.includes("Free Size")) return "Free Size";

    const c = parseInt(chest);
    if (c <= 34) return sizes.includes("XS") ? "XS" : "S";
    if (c <= 36) return sizes.includes("S") ? "S" : "M";
    if (c <= 38) return sizes.includes("M") ? "M" : "L";
    if (c <= 40) return sizes.includes("L") ? "L" : "XL";
    if (c <= 42) return sizes.includes("XL") ? "XL" : "XXL";
    return sizes.includes("XXL") ? "XXL" : sizes[sizes.length - 1];
  };

  const handleSubmit = () => {
    const rec = recommendSize();
    setResult(rec);
    setStep(3);
  };

  const reset = () => {
    setStep(0);
    setGender(null);
    setChest("");
    setWaist("");
    setHeight("");
    setResult(null);
  };

  return (
    <div className="fixed inset-0 z-[90] bg-foreground/60 flex items-end justify-center">
      <div className="bg-background w-full max-w-[480px] rounded-t-2xl p-5 animate-slide-up max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Ruler size={20} className="text-primary" />
            <h3 className="font-display text-lg font-bold">Find Your Size</h3>
          </div>
          <button onClick={() => { onClose(); reset(); }} className="p-1"><X size={20} /></button>
        </div>

        {step === 0 && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Who is this for?</p>
            {(["female", "male", "kids"] as Gender[]).map((g) => (
              <button
                key={g}
                onClick={() => { setGender(g); setStep(hasKidsSizes ? 2 : 1); }}
                className="w-full flex items-center justify-between border rounded-xl p-4 hover:border-primary transition"
              >
                <span className="text-sm font-medium capitalize">{g === "female" ? "👗 Women" : g === "male" ? "👔 Men" : "🧒 Kids"}</span>
                <ChevronRight size={16} className="text-muted-foreground" />
              </button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Enter your body measurements (in inches)</p>
            <div>
              <label className="text-xs font-semibold mb-1 block">Chest (inches)</label>
              <input
                type="number"
                value={chest}
                onChange={(e) => setChest(e.target.value)}
                placeholder="e.g. 38"
                className="w-full border rounded-lg px-3 py-2.5 text-sm bg-background"
              />
            </div>
            <div>
              <label className="text-xs font-semibold mb-1 block">Waist (inches)</label>
              <input
                type="number"
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                placeholder="e.g. 32"
                className="w-full border rounded-lg px-3 py-2.5 text-sm bg-background"
              />
            </div>
            <button
              onClick={handleSubmit}
              disabled={!chest}
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-semibold disabled:opacity-40"
            >
              Find My Size
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Enter your child's height</p>
            <div>
              <label className="text-xs font-semibold mb-1 block">Height (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g. 110"
                className="w-full border rounded-lg px-3 py-2.5 text-sm bg-background"
              />
            </div>
            <button
              onClick={handleSubmit}
              disabled={!height}
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-semibold disabled:opacity-40"
            >
              Find Size
            </button>
          </div>
        )}

        {step === 3 && result && (
          <div className="text-center py-6 space-y-4">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
              <span className="text-3xl font-bold text-success">{result}</span>
            </div>
            <div>
              <p className="font-display text-lg font-bold">We recommend size {result}</p>
              <p className="text-sm text-muted-foreground mt-1">Based on your measurements</p>
            </div>
            <button
              onClick={() => { onSelectSize(result); onClose(); reset(); }}
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-semibold"
            >
              Select Size {result}
            </button>
            <button onClick={reset} className="text-xs text-primary">Try again</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SizeQuiz;
