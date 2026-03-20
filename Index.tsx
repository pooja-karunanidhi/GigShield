import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, CloudRain, Zap, Brain, Eye, Wallet, BarChart3, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-delivery.jpg";
import Navbar from "@/components/Navbar";

const features = [
  {
    icon: CloudRain,
    title: "Parametric Triggers",
    desc: "Automatic claim activation when rainfall > 50mm, temperature > 42°C, or AQI > 400 is detected.",
  },
  {
    icon: Zap,
    title: "Instant Payouts",
    desc: "Compensation sent directly to your UPI within minutes of trigger activation.",
  },
  {
    icon: Brain,
    title: "AI Risk Assessment",
    desc: "Dynamic premium calculation using weather history, location data, and seasonal patterns.",
  },
  {
    icon: Eye,
    title: "Fraud Detection",
    desc: "ML-powered anomaly detection catches GPS spoofing, fake claims, and location mismatches.",
  },
  {
    icon: Wallet,
    title: "Affordable Premiums",
    desc: "Plans starting at just ₹20/week, designed for gig workers' budgets.",
  },
  {
    icon: BarChart3,
    title: "Real-time Monitoring",
    desc: "Live weather tracking and earnings analytics on your personal dashboard.",
  },
];

const plans = [
  {
    name: "Basic",
    premium: "₹20",
    coverage: "₹300/day",
    features: ["Up to ₹300/day coverage", "Weather alerts", "Weekly reports", "UPI payouts"],
    popular: false,
  },
  {
    name: "Standard",
    premium: "₹40",
    coverage: "₹600/day",
    features: ["Up to ₹600/day coverage", "Priority alerts", "Daily reports", "Instant UPI payouts", "Claim history"],
    popular: true,
  },
  {
    name: "Premium",
    premium: "₹60",
    coverage: "₹1000/day",
    features: ["Up to ₹1000/day coverage", "Priority alerts", "Real-time reports", "Instant UPI payouts", "Dedicated support", "Fraud protection"],
    popular: false,
  },
];

const triggers = [
  { condition: "Heavy Rain", threshold: "Rainfall > 50mm", icon: "🌧️" },
  { condition: "Extreme Heat", threshold: "Temperature > 42°C", icon: "🔥" },
  { condition: "Flood Warning", threshold: "Government Alert", icon: "🌊" },
  { condition: "Severe Pollution", threshold: "AQI > 400", icon: "😷" },
];

const stats = [
  { value: "10,000+", label: "Workers Protected" },
  { value: "₹2.5Cr", label: "Claims Paid" },
  { value: "< 30min", label: "Avg Payout Time" },
  { value: "98.5%", label: "Claim Success Rate" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Delivery rider in rain" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero opacity-85" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6">
                <Shield size={14} />
                AI-Powered Parametric Insurance
              </span>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground leading-tight mb-6">
                Protect Your
                <br />
                <span className="text-secondary">Gig Income</span>
                <br />
                From Weather Risks
              </h1>

              <p className="text-lg md:text-xl text-primary-foreground/70 max-w-xl mb-8 font-body">
                Weekly income protection for delivery partners. When bad weather stops your earnings, we pay you automatically.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register">
                  <Button size="lg" className="bg-gradient-accent text-secondary-foreground font-semibold text-base px-8 py-6 shadow-glow hover:opacity-90 transition-opacity">
                    Get Protected Now <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
                <Link to="/plans">
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6">
                    View Plans
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {stats.map((s) => (
                <div key={s.label} className="text-center md:text-left">
                  <div className="text-2xl md:text-3xl font-display font-bold text-primary-foreground">{s.value}</div>
                  <div className="text-sm text-primary-foreground/50">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Fully automated income protection in 4 simple steps</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Subscribe", desc: "Choose a weekly plan starting at ₹20" },
              { step: "02", title: "We Monitor", desc: "AI tracks weather conditions in your city 24/7" },
              { step: "03", title: "Auto-Trigger", desc: "Claims activate when bad weather is detected" },
              { step: "04", title: "Get Paid", desc: "Compensation sent to your UPI instantly" },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="relative text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-6xl font-display font-bold text-primary/10 mb-2">{item.step}</div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">Powered by AI</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Advanced technology protecting gig workers</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-shadow duration-300 border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parametric Triggers */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">Parametric Triggers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Claims activate automatically when these conditions are met</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {triggers.map((t, i) => (
              <motion.div
                key={t.condition}
                className="bg-card rounded-xl p-6 border border-border text-center shadow-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl mb-3">{t.icon}</div>
                <h3 className="font-display font-semibold text-foreground mb-1">{t.condition}</h3>
                <p className="text-sm text-muted-foreground">{t.threshold}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Preview */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">Weekly Plans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Affordable protection designed for gig workers</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((p, i) => (
              <motion.div
                key={p.name}
                className={`relative bg-card rounded-xl p-8 border shadow-card ${
                  p.popular ? "border-primary shadow-elevated scale-105" : "border-border"
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-primary text-primary-foreground text-xs font-semibold rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-foreground mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-display font-bold text-foreground">{p.premium}</span>
                  <span className="text-muted-foreground text-sm">/week</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">Up to {p.coverage} loss coverage</p>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/register">
                  <Button className={`w-full ${p.popular ? "bg-gradient-primary text-primary-foreground" : ""}`} variant={p.popular ? "default" : "outline"}>
                    Choose {p.name}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
              Don't Let Weather Stop Your Earnings
            </h2>
            <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
              Join thousands of delivery partners who are already protected. Start with just ₹20/week.
            </p>
            <Link to="/register">
              <Button size="lg" className="bg-gradient-accent text-secondary-foreground font-semibold px-10 py-6 shadow-glow hover:opacity-90 transition-opacity">
                Get Started Today <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="text-primary" size={20} />
              <span className="font-display font-bold text-foreground">GigShield</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 GigShield. Built for Guidewire DEVTrails 2026.
            </p>
            <div className="flex gap-6">
              <Link to="/plans" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Plans</Link>
              <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
              <Link to="/admin" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Admin</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
