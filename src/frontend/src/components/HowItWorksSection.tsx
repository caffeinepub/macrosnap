import { BarChart3, Camera, Cpu } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Camera,
    step: "01",
    title: "Snap",
    description:
      "Take a photo of your meal or upload one from your gallery. Any food, any angle — we handle it all.",
    color: "bg-mint-light",
  },
  {
    icon: Cpu,
    step: "02",
    title: "Analyze",
    description:
      "Our AI instantly identifies the food and estimates precise calorie and protein content.",
    color: "bg-mint-medium",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "Track",
    description:
      "View your results, download a summary, and build a complete history of your daily nutrition.",
    color: "bg-mint-deep",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
            Simple Process
          </p>
          <h2 className="font-heading font-bold text-4xl text-foreground">
            How MacroSnap Works
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Three simple steps to know exactly what you're eating.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="bg-white border border-border rounded-2xl p-8 shadow-card h-full">
                <div
                  className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center mb-6`}
                >
                  <step.icon className="w-7 h-7 text-foreground" />
                </div>
                <span className="text-4xl font-heading font-bold text-border">
                  {step.step}
                </span>
                <h3 className="font-heading font-bold text-xl text-foreground mt-2 mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 text-muted-foreground text-xl">
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
