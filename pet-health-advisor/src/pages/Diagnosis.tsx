import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, Upload, X, Sparkles, Camera, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const animals = [
  { id: "cattle", label: "Cattle", emoji: "🐄" },
  { id: "buffalo", label: "Buffalo", emoji: "🐃" },
  { id: "goat", label: "Goat", emoji: "🐐" },
  { id: "sheep", label: "Sheep", emoji: "🐑" },
  { id: "pig", label: "Pig", emoji: "🐷" },
  { id: "poultry", label: "Poultry", emoji: "🐔" },
];

const symptomList = ["Fever", "Swelling", "Lameness", "Discharge", "Reduced milk", "Skin lesions"];

const mockDiseases: Record<string, { name: string; confidence: number; treatment: string }[]> = {
  cattle: [
    { name: "Foot-and-Mouth Disease (FMD)", confidence: 82, treatment: "Isolate animal immediately. Clean lesions with mild antiseptic and consult a veterinarian for vaccination support." },
    { name: "Mastitis", confidence: 64, treatment: "Apply warm compress to udder, ensure complete milking, and seek antibiotic guidance from a vet." },
    { name: "Bloat", confidence: 41, treatment: "Walk the animal, avoid lush legumes, administer anti-bloat medication if available." },
  ],
  goat: [
    { name: "PPR (Goat Plague)", confidence: 78, treatment: "Quarantine immediately. Provide supportive care with electrolytes and contact a vet for vaccination." },
    { name: "Contagious Ecthyma (Orf)", confidence: 55, treatment: "Apply topical antiseptic. Soft feed; lesions usually heal in 3-4 weeks." },
  ],
  default: [
    { name: "General infection", confidence: 60, treatment: "Isolate, ensure clean water and rest. Consult a local veterinarian for confirmed diagnosis." },
    { name: "Nutritional deficiency", confidence: 35, treatment: "Improve mineral mix and balanced feed. Monitor over 7 days." },
  ],
};

const Diagnosis = () => {
  const [selectedAnimal, setSelectedAnimal] = useState<string>("cattle");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<typeof mockDiseases.default | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File must be under 10MB");
      return;
    }
    setImageUrl(URL.createObjectURL(file));
    setResults(null);
  };

  const toggleSymptom = (s: string) => {
    setSymptoms((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const predict = () => {
    if (!imageUrl) {
      toast.error("Please upload an animal photo first");
      return;
    }
    setLoading(true);
    setResults(null);
    setTimeout(() => {
      setResults(mockDiseases[selectedAnimal] ?? mockDiseases.default);
      setLoading(false);
      toast.success("Diagnosis ready");
    }, 1600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="container-page pt-10 pb-12 flex-1">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <header className="text-center mt-8 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <Camera className="h-3.5 w-3.5" /> Image-Based Diagnosis
          </span>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold leading-tight">
            Upload a photo. Get instant AI guidance.
          </h1>
          <p className="mt-4 text-muted-foreground">
            Pick the animal, share a clear photo and any symptoms you've noticed. We'll suggest the most likely conditions.
          </p>
        </header>

        <div className="mt-12 grid lg:grid-cols-3 gap-6">
          {/* LEFT: form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Animal selector */}
            <section className="bg-card rounded-2xl p-7 shadow-card border border-border/60">
              <h2 className="font-display text-xl font-bold mb-5">Select Animal Type</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {animals.map((a) => {
                  const active = selectedAnimal === a.id;
                  return (
                    <button
                      key={a.id}
                      onClick={() => setSelectedAnimal(a.id)}
                      className={`group rounded-xl p-5 text-center border-2 transition-all ${
                        active
                          ? "border-primary bg-primary/5 shadow-cta"
                          : "border-border bg-background hover:border-primary/40 hover:bg-secondary"
                      }`}
                    >
                      <div className="text-4xl mb-2">{a.emoji}</div>
                      <div className={`text-sm font-semibold ${active ? "text-primary" : "text-foreground"}`}>{a.label}</div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Upload */}
            <section className="bg-card rounded-2xl p-7 shadow-card border border-border/60">
              <h2 className="font-display text-xl font-bold mb-5">Upload Animal Photo</h2>
              {imageUrl ? (
                <div className="relative rounded-xl overflow-hidden border border-border">
                  <img src={imageUrl} alt="Uploaded animal" className="w-full h-72 object-cover" />
                  <button
                    onClick={() => setImageUrl(null)}
                    className="absolute top-3 right-3 h-9 w-9 rounded-full bg-background/95 inline-flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition"
                    aria-label="Remove"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const f = e.dataTransfer.files?.[0];
                    if (f) handleFile(f);
                  }}
                  className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-secondary/40 hover:bg-secondary hover:border-primary/50 transition-colors cursor-pointer py-14 px-6 text-center"
                >
                  <div className="h-14 w-14 rounded-full bg-primary/10 text-primary inline-flex items-center justify-center">
                    <Upload className="h-6 w-6" />
                  </div>
                  <div className="font-display text-lg font-bold">Click to upload or drag and drop</div>
                  <div className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</div>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                  />
                </label>
              )}
            </section>

            {/* Symptoms */}
            <section className="bg-card rounded-2xl p-7 shadow-card border border-border/60">
              <h2 className="font-display text-xl font-bold mb-1">Observed Symptoms</h2>
              <p className="text-sm text-muted-foreground mb-5">Optional — helps the AI be more accurate.</p>
              <div className="grid grid-cols-2 gap-3">
                {symptomList.map((s) => {
                  const active = symptoms.includes(s);
                  return (
                    <button
                      key={s}
                      onClick={() => toggleSymptom(s)}
                      className={`rounded-xl border-2 px-4 py-3.5 text-sm font-semibold transition-all text-left ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background hover:border-primary/40 hover:bg-secondary"
                      }`}
                    >
                      {active && "✓ "}{s}
                    </button>
                  );
                })}
              </div>
            </section>

            <Button onClick={predict} disabled={loading} variant="hero" size="xl" className="w-full">
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Analyzing…
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" /> Predict Disease
                </>
              )}
            </Button>
          </div>

          {/* RIGHT: results */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-card rounded-2xl p-7 shadow-card border border-border/60 min-h-[300px]">
              <h2 className="font-display text-xl font-bold mb-5 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" /> AI Results
              </h2>

              {!results && !loading && (
                <div className="flex flex-col items-center justify-center text-center py-10 text-muted-foreground">
                  <AlertCircle className="h-10 w-10 mb-3 text-muted-foreground/40" />
                  <p className="text-sm max-w-xs">
                    Upload an image and click "Predict Disease" to see AI-generated suggestions here.
                  </p>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center text-center py-10 text-muted-foreground">
                  <Loader2 className="h-10 w-10 animate-spin text-primary mb-3" />
                  <p className="text-sm">Analyzing your animal…</p>
                </div>
              )}

              {results && (
                <div className="space-y-4 animate-fade-in-up">
                  {results.map((r, i) => (
                    <div key={r.name} className="rounded-xl border border-border p-4 bg-background">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2">
                          {i === 0 && <CheckCircle2 className="h-4 w-4 text-primary" />}
                          <div className="font-display font-bold leading-tight">{r.name}</div>
                        </div>
                        <span className="text-xs font-bold text-primary whitespace-nowrap">{r.confidence}%</span>
                      </div>
                      <div className="mt-3 h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className="h-full bg-gradient-warm" style={{ width: `${r.confidence}%` }} />
                      </div>
                      <p className="mt-3 text-xs text-muted-foreground leading-relaxed">{r.treatment}</p>
                    </div>
                  ))}
                  <p className="text-[11px] text-muted-foreground italic pt-2 border-t border-border">
                    AI suggestions are advisory. Always consult a qualified veterinarian for confirmation.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Diagnosis;
