"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, BarChart3, Clock, Database, MapPin, Play, ShieldCheck, Zap } from "lucide-react";

const ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} satisfies Variants;

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
} satisfies Variants;

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-hidden">
      {/* Dynamic Grid Background overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-surface/40 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-mono text-xl font-bold tracking-widest uppercase">
            CP <span className="text-primary">•</span> Analytics
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">მოდულები</Link>
            <Link href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">როგორ მუშაობს?</Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">ფასები</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground hidden sm:block">
              შესვლა
            </Link>
            <Link href="/register">
              <Button size="sm" className="font-medium shadow-lg shadow-primary/20">
                Demo მოითხოვე
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center relative z-10">
        
        {/* HERO SECTION */}
        <section className="w-full relative py-24 md:py-32 lg:py-40 flex justify-center px-4">
          <motion.div 
            style={{ y: yHero, opacity: opacityHero }}
            className="container max-w-5xl flex flex-col items-center text-center space-y-8"
            initial="hidden"
            animate="visible"
            variants={STAGGER_CONTAINER}
          >
            <motion.div variants={ANIMATION_VARIANTS} className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-primary font-medium tracking-wide">
              <Zap className="h-4 w-4 mr-2" /> B2B SaaS დისტრიბუციისთვის
            </motion.div>
            
            <motion.h1 variants={ANIMATION_VARIANTS} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.1]">
              Rs.ge · GPS · Rompetrol
              <br className="hidden md:block" /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                ერთ Dashboard-ში
              </span>
            </motion.h1>

            <motion.p variants={ANIMATION_VARIANTS} className="max-w-2xl text-lg md:text-xl text-muted-foreground font-medium">
              კვირაში 15 საათი Excel-ში წვალებას ახლა <strong className="text-foreground">30 წუთი</strong> სჭირდება. მოაგროვეთ მონაცემები სხვადასხვა სისტემიდან ავტომატურად.
            </motion.p>

            <motion.div variants={ANIMATION_VARIANTS} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base shadow-xl shadow-primary/20 group">
                  უფასო სადემონსტრაციო ვერსია
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base bg-transparent border-primary/30 text-foreground hover:bg-primary/10">
                <Play className="mr-2 h-4 w-4" /> ვიდეოს ნახვა
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div variants={ANIMATION_VARIANTS} className="pt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-medium text-muted-foreground items-center">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-success" /> Rs.ge სერტიფიცირებული
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" /> GPS ინტეგრაცია
              </div>
              <div className="flex items-center gap-2">
                <Building2Icon className="w-5 h-5 text-warning" /> 50+ კომპანია იყენებს
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* MOCKUP SHOWCASE */}
        <section className="w-full pb-24 px-4 flex justify-center relative">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="container max-w-6xl relative"
          >
            <div className="absolute inset-0 -top-8 bg-primary/20 blur-[100px] rounded-[50%]" />
            <div className="relative rounded-xl border border-border/50 bg-surface2 shadow-2xl shadow-primary/10 overflow-hidden ring-1 ring-white/10">
              {/* Fake Browser header */}
              <div className="h-10 border-b border-border bg-surface/80 flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/80" />
                  <div className="w-3 h-3 rounded-full bg-warning/80" />
                  <div className="w-3 h-3 rounded-full bg-success/80" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="w-1/2 max-w-md h-6 rounded bg-background/50 border border-border flex items-center px-3">
                    <span className="text-xs text-muted-foreground font-mono">app.cpanalytics.ge/distribution</span>
                  </div>
                </div>
              </div>
              <div className="aspect-[16/9] w-full bg-surface grid place-items-center relative">
                <div className="absolute inset-0 bg-background/50 flex flex-col">
                  {/* Mock Sidebar + Content rendering representation */}
                  <div className="flex flex-1 overflow-hidden">
                    <div className="w-48 border-r border-border bg-surface/50 p-4 space-y-3 hidden sm:block">
                      <div className="w-full h-6 bg-secondary rounded mb-8" />
                      <div className="w-3/4 h-4 bg-primary/20 rounded" />
                      <div className="w-full h-4 bg-secondary rounded" />
                      <div className="w-5/6 h-4 bg-secondary rounded" />
                      <div className="w-4/5 h-4 bg-secondary rounded" />
                    </div>
                    <div className="flex-1 p-6 space-y-6">
                      <div className="flex justify-between">
                        <div className="w-1/3 h-8 bg-foreground/10 rounded" />
                        <div className="w-1/4 h-8 bg-secondary rounded" />
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        <div className="h-24 bg-surface rounded-lg border border-border p-4 flex flex-col justify-between">
                          <div className="w-1/2 h-3 bg-muted rounded" />
                          <div className="w-3/4 h-6 bg-foreground/90 rounded" />
                        </div>
                        <div className="h-24 bg-surface rounded-lg border border-border p-4 flex flex-col justify-between">
                          <div className="w-1/2 h-3 bg-muted rounded" />
                          <div className="w-2/3 h-6 bg-foreground/90 rounded" />
                        </div>
                        <div className="h-24 bg-surface rounded-lg border border-border p-4 flex flex-col justify-between hidden md:flex">
                          <div className="w-1/2 h-3 bg-muted rounded" />
                          <div className="w-1/2 h-6 bg-foreground/90 rounded" />
                        </div>
                        <div className="h-24 bg-surface rounded-lg border border-border p-4 flex flex-col justify-between hidden md:flex">
                          <div className="w-1/2 h-3 bg-muted rounded" />
                          <div className="w-4/5 h-6 bg-destructive/80 rounded" />
                        </div>
                      </div>
                      <div className="flex-1 bg-surface rounded-lg border border-border p-4 space-y-4">
                        <div className="w-full h-8 bg-secondary/50 rounded" />
                        <div className="w-full h-8 bg-secondary/30 rounded" />
                        <div className="w-full h-8 bg-secondary/50 rounded" />
                        <div className="w-full h-8 bg-secondary/30 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* FEATURES GRID */}
        <section id="features" className="w-full py-24 bg-surface/30 border-t border-b border-border/50 flex justify-center px-4">
          <div className="container max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">ყველაფერი რაც დისტრიბუციას სჭირდება</h2>
              <p className="text-muted-foreground text-lg">მონაცემები 4 სხვადასხვა წყაროდან ერთიანდება ავტომატურად და გვაძლევს ერთ სრულ სურათს.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard 
                icon={<BarChart3 className="w-8 h-8 text-primary" />}
                title="გაყიდვების რეპორტი" 
                desc="Rs.ge-დან ზედნადებების ავტომატური ჩამოტვირთვა, კლიენტების და SKU-ების ანალიზი."
              />
              <FeatureCard 
                icon={<MapPin className="w-8 h-8 text-warning" />}
                title="დისტრიბუციის რეპორტი" 
                desc="მანქანების მარშრუტების, საწვავის ხარჯის და გატარებული ყუთების შედარება. 1 ყუთის ხარჯის დათვლა."
              />
              <FeatureCard 
                icon={<Database className="w-8 h-8 text-success" />}
                title="მარაგების მართვა" 
                desc="დარჩენილი სასიცოცხლო ციკლის დათვლა მარაგებისთვის. ავტომატური alerts და შეკვეთის ფორმირება."
              />
            </div>
          </div>
        </section>

        {/* PROBLEM SOLUTION */}
        <section className="w-full py-24 flex justify-center px-4">
          <div className="container max-w-5xl">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">Excel-ში მუშაობა ძვირი გიჯდებათ</h2>
                <ul className="space-y-4 pt-4">
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <div className="mt-1 rounded-full bg-destructive/20 p-1 flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-destructive" />
                    </div>
                    <span>ვერ ხედავთ რეალურ ხარჯს 1 ყუთზე მანქანების მიხედვით.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <div className="mt-1 rounded-full bg-destructive/20 p-1 flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-destructive" />
                    </div>
                    <span>მონაცემები 3-5 დღით იგვიანებს, რადგან ხელით ჯამდება.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <div className="mt-1 rounded-full bg-destructive/20 p-1 flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-destructive" />
                    </div>
                    <span>მარაგების ამოწურვის რისკი ყოველთვის მოულოდნელია.</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <Card className="relative bg-surface/80 backdrop-blur-xl border-primary/20 shadow-2xl p-8 space-y-8">
                  <div className="flex items-center gap-4 border-b border-border pb-6">
                    <div className="p-3 bg-success/20 text-success rounded-lg">
                      <Clock className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">CP Analytics-ით</h3>
                      <p className="text-sm text-success font-medium">real-time ავტომატიზაცია</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-muted-foreground">მონაცემთა სინქრონიზაცია</span>
                      <span className="text-primary font-mono">01:00 AM (ყოველდღე)</span>
                    </div>
                    <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                      <div className="w-full bg-success h-full" />
                    </div>
                    <div className="flex justify-between items-center text-sm font-medium pt-2">
                      <span className="text-muted-foreground">რეპორტის გენერაცია</span>
                      <span className="text-primary">2 წამი</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-border/40 bg-surface/20 py-12 flex justify-center px-4 mt-12">
        <div className="container max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-mono font-medium text-foreground uppercase">
            CP <span className="text-primary">•</span> Analytics
          </div>
          <div>© {new Date().getFullYear()} CP Analytics. All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="mailto:info@cpanalytics.ge" className="hover:text-primary transition-colors">info@cpanalytics.ge</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <Card className="bg-surface border-border hover:border-primary/30 transition-colors group">
      <CardContent className="p-6 space-y-4">
        <div className="p-3 w-14 h-14 rounded-xl bg-background border border-border group-hover:scale-110 transition-transform flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">
          {desc}
        </p>
      </CardContent>
    </Card>
  );
}

// Simple internal icon definition rather than importing
function Building2Icon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18ZM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  );
}
