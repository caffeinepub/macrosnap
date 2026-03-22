import { Zap } from "lucide-react";
import { SiInstagram, SiX, SiYoutube } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-lg">MacroSnap</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Instant calorie & protein tracking from food photos. Nutrition made
            effortless.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <p className="font-heading font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">
            Quick Links
          </p>
          <ul className="space-y-2">
            {[
              { label: "Features", id: "features" },
              { label: "How it Works", id: "how-it-works" },
              { label: "Analyze", id: "analyzer" },
            ].map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className="text-white/70 hover:text-white transition-colors text-sm"
                  data-ocid="footer.link"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <p className="font-heading font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">
            Social
          </p>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
              data-ocid="footer.link"
            >
              <SiInstagram className="w-5 h-5" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
              data-ocid="footer.link"
            >
              <SiX className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
              data-ocid="footer.link"
            >
              <SiYoutube className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <p className="font-heading font-semibold text-sm uppercase tracking-widest text-white/50 mb-4">
            Newsletter
          </p>
          <p className="text-white/60 text-sm mb-3">
            Get nutrition tips & updates.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="you@email.com"
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-accent"
              data-ocid="footer.input"
            />
            <button
              type="submit"
              className="w-9 h-9 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors"
              data-ocid="footer.submit_button"
            >
              <span className="text-white text-sm">→</span>
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-white/40 text-xs">
          <p>© {year} MacroSnap. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/70 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
