import { Button } from "@/components/ui/button";
import { ArrowRight, Dumbbell, Flame } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  const scrollToAnalyzer = () =>
    document.getElementById("analyzer")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-mint-light">
      {/* Split background block */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-mint-medium hidden md:block" />

      <div className="relative max-w-6xl mx-auto px-6 w-full py-32 grid md:grid-cols-2 gap-12 items-center">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 bg-white/70 border border-border rounded-full px-4 py-1.5 text-sm font-medium text-muted-foreground">
            <Flame className="w-4 h-4 text-accent" />
            Instant calorie & protein analysis
          </div>

          <h1 className="font-heading font-bold text-5xl md:text-6xl leading-[1.1] text-foreground">
            Snap Your Food.
            <br />
            <span className="text-accent">Know Your Macros.</span>
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            Upload a photo of any meal and instantly get accurate calorie and
            protein estimates. Track your nutrition effortlessly — no manual
            logging required.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              onClick={scrollToAnalyzer}
              className="bg-navy text-white hover:bg-navy/90 rounded-full px-8 py-6 text-base font-semibold shadow-hero"
              data-ocid="hero.primary_button"
            >
              Analyze a Photo
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              onClick={() =>
                document
                  .getElementById("how-it-works")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full px-6 py-6 text-base font-medium text-muted-foreground hover:text-foreground"
              data-ocid="hero.secondary_button"
            >
              See how it works →
            </Button>
          </div>

          {/* Quick stats */}
          <div className="flex gap-6 pt-2">
            <div>
              <p className="font-heading font-bold text-2xl text-foreground">
                500+
              </p>
              <p className="text-sm text-muted-foreground">
                Food items recognized
              </p>
            </div>
            <div className="w-px bg-border" />
            <div>
              <p className="font-heading font-bold text-2xl text-foreground">
                2s
              </p>
              <p className="text-sm text-muted-foreground">
                Average analysis time
              </p>
            </div>
            <div className="w-px bg-border" />
            <div>
              <p className="font-heading font-bold text-2xl text-foreground">
                95%
              </p>
              <p className="text-sm text-muted-foreground">Accuracy rate</p>
            </div>
          </div>
        </motion.div>

        {/* Right column: hero image card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative bg-white rounded-3xl shadow-hero overflow-hidden">
            <img
              src="/assets/generated/hero-food-bowl.dim_600x500.jpg"
              alt="Healthy food bowl"
              className="w-full h-80 md:h-96 object-cover"
            />
            {/* Floating macro labels */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-card flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <div>
                  <p className="text-xs text-muted-foreground leading-none">
                    Calories
                  </p>
                  <p className="font-heading font-bold text-sm text-foreground">
                    420 kcal
                  </p>
                </div>
              </div>
              <div className="bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-card flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-xs text-muted-foreground leading-none">
                    Protein
                  </p>
                  <p className="font-heading font-bold text-sm text-foreground">
                    32g
                  </p>
                </div>
              </div>
            </div>
            {/* Bottom label */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white font-heading font-semibold">
                Grilled Chicken Bowl
              </p>
              <p className="text-white/70 text-sm">
                High protein · Balanced macros
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
