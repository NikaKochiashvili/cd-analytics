"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Key, MapPin, Fuel, Package, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { finishOnboarding } from "./actions";

const STEPS = [
  { id: 1, title: "კომპანიის დეტალები", icon: Building2 },
  { id: 2, title: "Rs.ge ინტეგრაცია", icon: Key },
  { id: 3, title: "GPS სისტემა", icon: MapPin },
  { id: 4, title: "საწვავის აღრიცხვა", icon: Fuel },
  { id: 5, title: "პროდუქტების მოცემულობა", icon: Package },
];

export default function OnboardingWizard() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep((s) => Math.min(s + 1, 5));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <div className="flex min-h-screen w-full flex-col bg-background p-4 md:p-8">
      {/* Top Progress Bar */}
      <div className="mx-auto w-full max-w-4xl mb-12 flex items-center justify-between relative mt-8">
        <div className="absolute left-0 top-1/2 -z-10 h-1 w-full -translate-y-1/2 bg-surface2 rounded-full hidden md:block" />
        <div 
          className="absolute left-0 top-1/2 -z-10 h-1 -translate-y-1/2 bg-primary transition-all duration-500 rounded-full hidden md:block"
          style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
        />
        
        {STEPS.map((s) => {
          const isActive = s.id === step;
          const isPast = s.id < step;
          const Icon = s.icon;
          
          return (
            <div key={s.id} className="flex flex-col items-center">
              <div 
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  isActive 
                    ? "border-primary bg-primary text-primary-foreground scale-110 shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                    : isPast 
                      ? "border-success bg-success/20 text-success" 
                      : "border-border bg-surface text-muted-foreground"
                }`}
              >
                {isPast ? <CheckCircle2 className="h-6 w-6" /> : <Icon className="h-5 w-5" />}
              </div>
              <span className={`mt-2 text-xs font-medium hidden md:block ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                {s.title}
              </span>
            </div>
          )
        })}
      </div>

      {/* Main Content Area */}
      <div className="mx-auto w-full max-w-2xl flex-1 flex flex-col">
        <div className="flex-1 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <form action={finishOnboarding} className="h-full">
              <Card className="border-border bg-surface shadow-xl h-full flex flex-col">
                <CardHeader>
                  <CardTitle className="text-2xl">{STEPS[step-1].title}</CardTitle>
                  <CardDescription>
                    {step === 1 && "დაადასტურეთ თქვენი კომპანიის საკონტაქტო ინფო. მოგვიანებით შესაძლებელია რედაქტირება."}
                    {step === 2 && "Rs.ge API Credentials უზრუნველყოფს ზედნადებების / ინვოისების ავტომატურ ჩამოტვირთვას."}
                    {step === 3 && "მიუთითეთ, რომელ GPS პროვაიდერს იყენებთ ან შემოიტანეთ Excel-ით."}
                    {step === 4 && "ავტოპარკის საწვავის ანალიზისთვის Rompetrol/Gulf API ან CSV/Excel ფორმატი."}
                    {step === 5 && "პირველადი ბაზის ასატვირთად გამოიყენეთ Excel (SKU, ბრენდი, მოცულობა)."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-center space-y-4">
                  {/* STEP 1 */}
                  {step === 1 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>კომპანიის ტიპი</Label>
                          <Input defaultValue="დისტრიბუცია (B2B)" readOnly className="bg-background/50 text-muted-foreground" />
                        </div>
                        <div className="space-y-2">
                          <Label>ვალუტა (სტანდარტული)</Label>
                          <Input defaultValue="GEL (₾)" readOnly className="bg-background/50 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>ტელეფონი / Contact Phone</Label>
                        <Input placeholder="+995 5xx xx xx xx" className="bg-background/50" />
                      </div>
                    </div>
                  )}

                  {/* Steps 2-5: Placeholder */}
                  {step > 1 && (() => {
                    const StepIcon = STEPS[step - 1].icon;
                    return (
                      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 bg-background/20 rounded-lg border border-dashed border-border p-8">
                        <StepIcon className="h-12 w-12 text-muted-foreground/50" />
                        <div className="space-y-1">
                          <h3 className="font-medium text-lg text-foreground">მოდული მზადდება ინტეგრაციისთვის</h3>
                          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                            მომავალში აქ იქნება კონკრეტული სერვისის API გასაღებების შეყვანის ფორმა ან Excel-ის ატვირთვის ფუნქცია.
                          </p>
                        </div>
                        <Button variant="outline" size="sm" className="mt-4">
                          ინსტრუქცია ინტეგრაციაზე (PDF)
                        </Button>
                      </div>
                    );
                  })()}
                </CardContent>
                <CardFooter className="flex justify-between border-t border-border pt-6 bg-surface2/30">
                  <Button 
                    variant="outline" 
                    type="button"
                    onClick={prevStep} 
                    disabled={step === 1}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> უკან
                  </Button>
                  <Button 
                    type={step === 5 ? "submit" : "button"}
                    onClick={step === 5 ? undefined : nextStep}
                  >
                    {step === 5 ? "დასრულება და შესვლა" : "შემდეგი"} {step < 5 && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </CardFooter>
              </Card>
              </form>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
