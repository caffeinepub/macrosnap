import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Clock,
  Download,
  Dumbbell,
  Flame,
  RotateCcw,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

interface AnalysisResult {
  id: string;
  imageUrl: string;
  imageName: string;
  calories: number;
  protein: number;
  timestamp: Date;
}

function generateMockMacros(filename: string): {
  calories: number;
  protein: number;
} {
  const lowerName = filename.toLowerCase();
  const isHighProtein =
    /chicken|beef|fish|salmon|tuna|egg|steak|turkey|pork|shrimp/.test(
      lowerName,
    );
  const isLowCal = /salad|vegetable|veggie|green|fruit|apple|orange/.test(
    lowerName,
  );
  const isHighCal = /burger|pizza|pasta|cake|fries|cheese|bread|rice/.test(
    lowerName,
  );

  let calorieBase = 400;
  let proteinBase = 20;

  if (isHighProtein) {
    calorieBase = 380;
    proteinBase = 38;
  } else if (isLowCal) {
    calorieBase = 220;
    proteinBase = 8;
  } else if (isHighCal) {
    calorieBase = 650;
    proteinBase = 14;
  }

  const variance =
    filename.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 80;
  return {
    calories: Math.max(150, Math.round(calorieBase + variance - 40)),
    protein: Math.max(3, Math.round(proteinBase + (variance % 12) - 6)),
  };
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

async function downloadResult(result: AnalysisResult) {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#D9F2EA";
  ctx.fillRect(0, 0, 600, 420);

  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise<void>((resolve) => {
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = result.imageUrl;
  });
  ctx.save();
  ctx.beginPath();
  roundRect(ctx, 20, 20, 360, 280, 16);
  ctx.clip();
  ctx.drawImage(img, 20, 20, 360, 280);
  ctx.restore();

  ctx.fillStyle = "#FFFFFF";
  roundRect(ctx, 400, 20, 180, 280, 16);
  ctx.fill();

  ctx.fillStyle = "#1F2A44";
  ctx.font = "bold 18px system-ui";
  ctx.fillText("MacroSnap", 416, 55);

  ctx.fillStyle = "#F97316";
  ctx.font = "bold 14px system-ui";
  ctx.fillText("Calories", 416, 110);
  ctx.fillStyle = "#111827";
  ctx.font = "bold 28px system-ui";
  ctx.fillText(`${result.calories}`, 416, 145);
  ctx.fillStyle = "#4B5563";
  ctx.font = "14px system-ui";
  ctx.fillText("kcal", 416, 165);

  ctx.fillStyle = "#3B82F6";
  ctx.font = "bold 14px system-ui";
  ctx.fillText("Protein", 416, 210);
  ctx.fillStyle = "#111827";
  ctx.font = "bold 28px system-ui";
  ctx.fillText(`${result.protein}g`, 416, 245);
  ctx.fillStyle = "#4B5563";
  ctx.font = "14px system-ui";
  ctx.fillText("grams", 416, 265);

  ctx.fillStyle = "#4B5563";
  ctx.font = "13px system-ui";
  ctx.fillText(result.imageName, 20, 325);
  ctx.fillStyle = "#7ED6B8";
  ctx.font = "bold 13px system-ui";
  ctx.fillText("macrosnap.caffeine.ai", 20, 350);

  const link = document.createElement("a");
  link.download = `macrosnap-${result.imageName.replace(/\.[^.]+$/, "")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function AnalyzerSection() {
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(
    null,
  );
  const [history, setHistory] = useState<AnalysisResult[]>([
    {
      id: "1",
      imageUrl: "/assets/generated/hero-food-bowl.dim_600x500.jpg",
      imageName: "chicken-quinoa-bowl.jpg",
      calories: 420,
      protein: 38,
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: "2",
      imageUrl: "/assets/generated/hero-food-bowl.dim_600x500.jpg",
      imageName: "salmon-salad.jpg",
      calories: 310,
      protein: 28,
      timestamp: new Date(Date.now() - 7200000),
    },
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    const macros = generateMockMacros(file.name);
    setAnalyzing(true);
    setCurrentResult(null);

    setTimeout(() => {
      const result: AnalysisResult = {
        id: Date.now().toString(),
        imageUrl: url,
        imageName: file.name,
        calories: macros.calories,
        protein: macros.protein,
        timestamp: new Date(),
      };
      setCurrentResult(result);
      setHistory((prev) => [result, ...prev]);
      setAnalyzing(false);
      toast.success("Analysis complete!");
    }, 1500);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = "";
  };

  const reset = () => {
    if (currentResult) URL.revokeObjectURL(currentResult.imageUrl);
    setCurrentResult(null);
  };

  return (
    <section id="analyzer" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
            Try It Now
          </p>
          <h2 className="font-heading font-bold text-4xl text-foreground">
            Analyze Your Meal
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Upload a food photo and get instant calorie & protein estimates.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Upload / Results */}
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {!currentResult && !analyzing && (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    className={`w-full border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all text-left ${
                      dragging
                        ? "border-accent bg-mint-light scale-[1.02]"
                        : "border-border bg-muted hover:border-accent hover:bg-mint-light"
                    }`}
                    data-ocid="analyzer.dropzone"
                  >
                    <div className="w-16 h-16 bg-mint-light rounded-2xl flex items-center justify-center">
                      <Upload className="w-8 h-8 text-accent" />
                    </div>
                    <div className="text-center">
                      <p className="font-heading font-semibold text-foreground text-lg">
                        {dragging
                          ? "Drop your photo here"
                          : "Upload a food photo"}
                      </p>
                      <p className="text-muted-foreground text-sm mt-1">
                        Drag & drop or click to browse
                      </p>
                      <p className="text-muted-foreground text-xs mt-1">
                        JPG, PNG, WEBP supported
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center bg-navy text-white rounded-full px-6 py-2 text-sm font-semibold pointer-events-none">
                      Choose Photo
                    </span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={onFileChange}
                    data-ocid="analyzer.input"
                  />
                </motion.div>
              )}

              {analyzing && (
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-2 border-border rounded-3xl p-12 flex flex-col items-center justify-center gap-4"
                  data-ocid="analyzer.loading_state"
                >
                  <div className="relative w-20 h-20">
                    <div className="w-20 h-20 rounded-full border-4 border-mint-light" />
                    <div className="absolute inset-0 w-20 h-20 rounded-full border-4 border-t-accent animate-spin" />
                  </div>
                  <p className="font-heading font-semibold text-foreground text-xl">
                    Analyzing...
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Identifying food and calculating macros
                  </p>
                </motion.div>
              )}

              {currentResult && !analyzing && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="relative rounded-3xl overflow-hidden">
                    <img
                      src={currentResult.imageUrl}
                      alt={currentResult.imageName}
                      className="w-full h-56 object-cover"
                    />
                    <button
                      type="button"
                      onClick={reset}
                      className="absolute top-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                      data-ocid="analyzer.close_button"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-mint-light border-0 rounded-2xl shadow-none">
                      <CardContent className="p-6 text-center">
                        <Flame className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                        <p className="font-heading font-bold text-4xl text-foreground">
                          {currentResult.calories}
                        </p>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                          Calories (kcal)
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-mint-light border-0 rounded-2xl shadow-none">
                      <CardContent className="p-6 text-center">
                        <Dumbbell className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                        <p className="font-heading font-bold text-4xl text-foreground">
                          {currentResult.protein}
                          <span className="text-xl">g</span>
                        </p>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                          Protein
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => downloadResult(currentResult)}
                      className="flex-1 bg-navy text-white rounded-full font-semibold"
                      data-ocid="analyzer.primary_button"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Results
                    </Button>
                    <Button
                      variant="outline"
                      onClick={reset}
                      className="rounded-full"
                      data-ocid="analyzer.secondary_button"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* History */}
          <div>
            <h3 className="font-heading font-bold text-xl text-foreground mb-5">
              Past Analyses
            </h3>
            {history.length === 0 ? (
              <div
                className="text-center py-12 text-muted-foreground border-2 border-dashed border-border rounded-2xl"
                data-ocid="analyzer.empty_state"
              >
                No analyses yet. Upload a photo to get started.
              </div>
            ) : (
              <div className="space-y-3">
                {history.slice(0, 6).map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    data-ocid={`analyzer.item.${i + 1}`}
                  >
                    <Card className="border border-border rounded-2xl shadow-none hover:shadow-card transition-shadow">
                      <CardContent className="p-4 flex items-center gap-4">
                        <img
                          src={item.imageUrl}
                          alt={item.imageName}
                          className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground text-sm truncate">
                            {item.imageName}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Flame className="w-3 h-3 text-orange-400" />
                              {item.calories} kcal
                            </span>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Dumbbell className="w-3 h-3 text-blue-400" />
                              {item.protein}g protein
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                          <Clock className="w-3 h-3" />
                          {item.timestamp.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
