import { Download, Dumbbell, Flame } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Flame,
    title: "Calorie Tracking",
    description:
      "Get accurate calorie estimates for any meal with a single photo. Powered by advanced food recognition AI that identifies ingredients and portions.",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: Dumbbell,
    title: "Protein Analysis",
    description:
      "Know exactly how much protein is in your meal. Perfect for athletes, gym-goers, and anyone focusing on muscle gain or weight management goals.",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: Download,
    title: "Download Summary",
    description:
      "Generate and download a clean nutrition summary with your food photo and macro data. Save it or share it with your dietitian or fitness coach.",
    color: "text-accent",
    bg: "bg-mint-light",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-mint-light">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
            Core Features
          </p>
          <h2 className="font-heading font-bold text-4xl text-foreground">
            Seamless Features
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to stay on top of your calorie and protein
            goals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-card h-full border border-border">
                <div
                  className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-5`}
                >
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                  {f.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {f.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
