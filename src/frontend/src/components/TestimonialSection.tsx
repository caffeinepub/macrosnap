import { Star } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Fitness Enthusiast",
    initials: "SM",
    quote:
      "MacroSnap changed how I track my meals. I just snap a photo and instantly know my calories and protein. No more manual logging!",
    stars: 5,
  },
  {
    name: "James K.",
    role: "Personal Trainer",
    initials: "JK",
    quote:
      "I recommend MacroSnap to all my clients. It's incredibly accurate and takes the guesswork out of nutrition tracking.",
    stars: 5,
  },
  {
    name: "Priya R.",
    role: "Nutritionist",
    initials: "PR",
    quote:
      "The protein estimates are surprisingly accurate. As a nutritionist, I appreciate tools that help my clients stay on track effortlessly.",
    stars: 5,
  },
];

const STAR_INDICES = [0, 1, 2, 3, 4];

export default function TestimonialSection() {
  return (
    <section className="py-24 bg-mint-light">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-accent tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2 className="font-heading font-bold text-4xl text-foreground">
            Loved by Health Enthusiasts
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="bg-white rounded-2xl p-7 shadow-card h-full border border-border">
                <div className="flex mb-3">
                  {STAR_INDICES.slice(0, t.stars).map((starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-5 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-mint-medium flex items-center justify-center">
                    <span className="font-heading font-bold text-sm text-foreground">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-foreground text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
