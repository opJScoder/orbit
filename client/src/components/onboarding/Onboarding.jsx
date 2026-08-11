import { useEffect, useMemo, useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, Check, User, Hash, TrendingUp, Award } from 'lucide-react'
import { isValidEnrollment, isValidScore, admissionYearFrom, branchCodeFrom, estimateSemester } from '../../lib/gtu.js'

const AmbientField = lazy(() => import('../three/AmbientField.jsx'))
const IDBeacon = lazy(() => import('../three/IDBeacon.jsx'))

const STEPS = [
  { key: 'name', label: 'Name', icon: User },
  { key: 'enrollment', label: 'Enroll', icon: Hash },
  { key: 'spi', label: 'SPI', icon: TrendingUp },
  { key: 'cpi', label: 'CPI', icon: Award },
  { key: 'review', label: 'Confirm', icon: Check },
]

const variants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
}

export default function Onboarding({ account, onComplete, onBackToSignIn }) {
  const saved = JSON.parse(localStorage.getItem("onboarding")) || {};

  const [stepIndex, setStepIndex] = useState(saved.stepIndex ?? 0);
  const [dir, setDir] = useState(1);
  const [error, setError] = useState("");

  const [form, setForm] = useState(
    saved.form ?? {
      name: "",
      enrollment: "",
      spi: "",
      cpi: "",
    },
  );
  const step = STEPS[stepIndex];

  const derived = useMemo(() => {
    if (!isValidEnrollment(form.enrollment)) return null;
    const year = admissionYearFrom(form.enrollment);
    const branch = branchCodeFrom(form.enrollment);
    const semester = estimateSemester(year);
    return { year, branch, semester };
  }, [form.enrollment]);
  useEffect(() => {
    localStorage.setItem(
      "onboarding",
      JSON.stringify({
        stepIndex,
        form,
      }),
    );
  }, [stepIndex, form]);
  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setError("");
  }

  function validateCurrent() {
    if (step.key === "name")
      return (
        form.name.trim().length >= 2 || "Enter your full name (2+ characters)."
      );
    if (step.key === "enrollment")
      return (
        isValidEnrollment(form.enrollment) ||
        "GTU enrollment numbers are exactly 12 digits."
      );
    if (step.key === "spi")
      return (
        isValidScore(form.spi) || "SPI should be a number between 0 and 10."
      );
    if (step.key === "cpi")
      return (
        isValidScore(form.cpi) || "CPI should be a number between 0 and 10."
      );
    return true;
  }

  function goNext() {
    const result = validateCurrent();
    if (result !== true) {
      setError(
        typeof result === "string" ? result : "Check this field and try again.",
      );
      return;
    }
    setError("");
    setDir(1);
    if (stepIndex < STEPS.length - 1) setStepIndex((i) => i + 1);
  }

  function goBack() {
    if (stepIndex === 0) return;
    setError("");
    setDir(-1);
    setStepIndex((i) => i - 1);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      goNext();
    }
  }

  function launch() {
    localStorage.removeItem("onboarding");

    onComplete({
      name: form.name.trim(),
      enrollment: form.enrollment.trim(),
      spi: Number(form.spi),
      cpi: Number(form.cpi),
      semester: derived?.semester ?? 1,
      branch: derived?.branch ?? "00",
      email: account?.email,
    });
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-void text-text">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 noise-veil" />
      <Suspense fallback={null}>
        <AmbientField />
      </Suspense>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 py-16">
        {/* Beacon */}
        <div className="h-40 w-40 sm:h-48 sm:w-48">
          <Suspense
            fallback={
              <div className="h-full w-full animate-pulse-soft rounded-full bg-accent-dim/40" />
            }
          >
            <IDBeacon chargeLevel={stepIndex + 1} />
          </Suspense>
        </div>

        {/* Progress rail */}
        <div className="mb-8 mt-2 flex w-full max-w-md items-center justify-between gap-1.5">
          {STEPS.map((s, i) => (
            <div
              key={s.key}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div
                className={`h-1.5 w-full rounded-full transition-all duration-500 ${
                  i <= stepIndex
                    ? "bg-accent shadow-[0_0_10px_rgba(46,111,255,0.7)]"
                    : "bg-line"
                }`}
              />
              <span
                className={`font-mono text-[10px] uppercase tracking-widest transition-colors duration-500 ${
                  i === stepIndex ? "text-accent-soft" : "text-faint"
                }`}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="panel panel-glow relative w-full max-w-md overflow-hidden rounded-2xl p-8">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step.key}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {step.key === "name" && (
                <StepShell
                  eyebrow="Step 1 of 5"
                  title="Who's logging in?"
                  subtitle="This is how Orbit will greet you every time."
                >
                  <input
                    autoFocus
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="e.g. Aarav Patel"
                    className="w-full rounded-xl border border-line bg-base px-4 py-3.5 font-display text-lg text-text outline-none transition-all duration-300 placeholder:text-faint focus:border-accent focus:shadow-[0_0_0_4px_rgba(46,111,255,0.15)]"
                  />
                </StepShell>
              )}

              {step.key === "enrollment" && (
                <StepShell
                  eyebrow="Step 2 of 5"
                  title="Your GTU enrollment number"
                  subtitle="12 digits. We'll line up your semester automatically from it."
                >
                  <input
                    autoFocus
                    inputMode="numeric"
                    value={form.enrollment}
                    onChange={(e) =>
                      update(
                        "enrollment",
                        e.target.value.replace(/\D/g, "").slice(0, 12),
                      )
                    }
                    onKeyDown={handleKeyDown}
                    placeholder="220123107001"
                    className="w-full rounded-xl border border-line bg-base px-4 py-3.5 font-mono text-lg tracking-[0.15em] text-text outline-none transition-all duration-300 placeholder:text-faint focus:border-accent focus:shadow-[0_0_0_4px_rgba(46,111,255,0.15)]"
                  />
                  {derived && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-3 font-mono text-xs text-accent-soft"
                    >
                      Reading admission year {derived.year} · estimated semester{" "}
                      {derived.semester}
                    </motion.p>
                  )}
                </StepShell>
              )}

              {step.key === "spi" && (
                <StepShell
                  eyebrow="Step 3 of 5"
                  title="This semester's SPI"
                  subtitle="Your most recent Semester Performance Index, out of 10."
                >
                  <ScoreInput
                    value={form.spi}
                    onChange={(v) => update("spi", v)}
                    onKeyDown={handleKeyDown}
                  />
                </StepShell>
              )}

              {step.key === "cpi" && (
                <StepShell
                  eyebrow="Step 4 of 5"
                  title="Your CPI"
                  subtitle="Cumulative Performance Index, across every semester so far."
                >
                  <ScoreInput
                    value={form.cpi}
                    onChange={(v) => update("cpi", v)}
                    onKeyDown={handleKeyDown}
                  />
                </StepShell>
              )}

              {step.key === "review" && (
                <StepShell
                  eyebrow="Step 5 of 5"
                  title="Confirm and launch"
                  subtitle="This is what your console will show."
                >
                  <dl className="space-y-3 font-mono text-sm">
                    <Row label="Name" value={form.name} />
                    <Row label="Enrollment" value={form.enrollment} />
                    <Row label="SPI" value={Number(form.spi).toFixed(2)} />
                    <Row label="CPI" value={Number(form.cpi).toFixed(2)} />
                    <Row
                      label="Semester"
                      value={String(derived?.semester ?? "—")}
                    />
                  </dl>
                </StepShell>
              )}

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 text-sm text-danger"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={stepIndex === 0 ? onBackToSignIn : goBack}
                  className="flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm text-muted transition-all duration-300 hover:text-text"
                >
                  <ArrowLeft size={15} /> {stepIndex === 0 ? "Sign In" : "Back"}
                </button>

                {step.key === "review" ? (
                  <button
                    type="button"
                    onClick={launch}
                    className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-accent px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_36px_-8px_rgba(46,111,255,0.65)]"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    Launch dashboard <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={goNext}
                    className="group flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_36px_-8px_rgba(46,111,255,0.65)]"
                  >
                    Continue
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function StepShell({ eyebrow, title, subtitle, children }) {
  return (
    <div>
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent-soft">{eyebrow}</span>
      <h2 className="mt-2 font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </div>
  )
}

function ScoreInput({ value, onChange, onKeyDown }) {
  return (
    <div className="flex items-center gap-4">
      <input
        autoFocus
        inputMode="decimal"
        value={value}
        onChange={(e) => {
          const v = e.target.value.replace(/[^0-9.]/g, '')
          onChange(v)
        }}
        onKeyDown={onKeyDown}
        placeholder="8.50"
        className="w-32 rounded-xl border border-line bg-base px-4 py-3.5 text-center font-mono text-2xl text-text outline-none transition-all duration-300 placeholder:text-faint focus:border-accent focus:shadow-[0_0_0_4px_rgba(46,111,255,0.15)]"
      />
      <span className="font-mono text-sm text-faint">/ 10.00</span>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-line-soft pb-2">
      <dt className="text-faint">{label}</dt>
      <dd className="text-text">{value || '—'}</dd>
    </div>
  )
}
