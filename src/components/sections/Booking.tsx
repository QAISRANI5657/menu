"use client";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, CheckCircle, Users } from "lucide-react";
import { useState, type FormEvent } from "react";

interface FormData {
  name: string;
  date: string;
  time: string;
  guests: string;
}

interface FormErrors {
  name?: string;
  date?: string;
  time?: string;
  guests?: string;
}

export function Booking() {
  const [form, setForm] = useState<FormData>({
    name: "",
    date: "",
    time: "",
    guests: "2",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.date) next.date = "Please select a date";
    else {
      const selected = new Date(form.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) next.date = "Date must be in the future";
    }
    if (!form.time) next.time = "Please select a time";
    if (!form.guests || Number(form.guests) < 1)
      next.guests = "At least 1 guest required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const inputClass = (field: keyof FormErrors) =>
    cn(
      "w-full rounded-xl border bg-stone-900/50 px-4 py-3 text-stone-100 placeholder:text-stone-500",
      "transition-colors focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20",
      errors[field] ? "border-red-500/50" : "border-stone-700"
    );

  return (
    <section
      id={SECTION_IDS.booking}
      className="section-padding scroll-mt-header relative bg-stone-900/30"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Reservations"
          title="Book Your Table"
          description="Reserve your spot for an unforgettable dining experience. We look forward to welcoming you."
        />

        <ScrollReveal className="mx-auto max-w-lg">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-amber-500/30 bg-stone-900/60 p-10 text-center backdrop-blur-sm"
              >
                <CheckCircle className="mx-auto mb-4 h-14 w-14 text-amber-500" />
                <h3 className="font-display mb-2 text-2xl font-semibold text-stone-50">
                  Reservation Received!
                </h3>
                <p className="text-stone-400">
                  Thank you, {form.name}. We&apos;ll confirm your table for{" "}
                  {form.guests} guests on {form.date} at {form.time}.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="rounded-2xl border border-stone-800/80 bg-stone-900/50 p-6 backdrop-blur-sm sm:p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="font-accent mb-2 block text-sm font-medium text-stone-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className={inputClass("name")}
                      placeholder="John Smith"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="date"
                        className="font-accent mb-2 flex items-center gap-1.5 text-sm font-medium text-stone-300"
                      >
                        <Calendar className="h-4 w-4" aria-hidden />
                        Date
                      </label>
                      <input
                        id="date"
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, date: e.target.value }))
                        }
                        className={inputClass("date")}
                      />
                      {errors.date && (
                        <p className="mt-1 text-sm text-red-400">{errors.date}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="time"
                        className="font-accent mb-2 block text-sm font-medium text-stone-300"
                      >
                        Time
                      </label>
                      <input
                        id="time"
                        type="time"
                        value={form.time}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, time: e.target.value }))
                        }
                        className={inputClass("time")}
                      />
                      {errors.time && (
                        <p className="mt-1 text-sm text-red-400">{errors.time}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="guests"
                      className="font-accent mb-2 flex items-center gap-1.5 text-sm font-medium text-stone-300"
                    >
                      <Users className="h-4 w-4" aria-hidden />
                      Number of Guests
                    </label>
                    <select
                      id="guests"
                      value={form.guests}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, guests: e.target.value }))
                      }
                      className={inputClass("guests")}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p className="mt-1 text-sm text-red-400">{errors.guests}</p>
                    )}
                  </div>
                </div>

                <Button type="submit" className="mt-6 w-full" size="lg">
                  Confirm Reservation
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  );
}
