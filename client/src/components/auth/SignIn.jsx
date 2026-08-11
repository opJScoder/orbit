import { GoogleLogin } from "@react-oauth/google";
import { useState, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Mail, Lock, Loader2, Satellite } from "lucide-react";

import WelcomeOverlay from "./WelcomeOverlay";

const AmbientField = lazy(() => import("../three/AmbientField.jsx"));
const IDBeacon = lazy(() => import("../three/IDBeacon.jsx"));

export default function SignIn({ onAuthenticated }) {
  const [mode, setMode] = useState("idle"); // idle | email-loading | google-loading
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState("");
  const [showOverlay, setShowOverlay] = useState(
    !localStorage.getItem("orbit-welcome"),
  );

  const emailValid = /^\S+@\S+\.\S+$/.test(email);

  const busy = mode === "email-loading" || mode === "google-loading";

  async function handleEmailSubmit(e) {
    e.preventDefault();
    setTouched(true);

    if (!emailValid || password.length < 8) {
      setError("Enter a valid email and password (minimum 8 characters).");
      return;
    }

    setError("");
    setMode("email-loading");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message || "Google Sign-In failed.");
        setMode("idle");
        return;
      }

      onAuthenticated(data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
      setMode("idle");
    }
  }

  function handleEnterOrbit() {
    // localStorage.setItem("orbit-welcome", "true")
    setShowOverlay(false);
  }

  async function handleGoogleSuccess(response) {
    setMode("google-loading");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          credential: response.credential,
        }),
      });

      const data = await res.json();
      if (!data.success) {
        setMode("idle");
        return;
      }
      onAuthenticated(data);
    } catch (err) {
      console.error(err);
      setMode("idle");
    }
  }

  function handleGoogleError() {
    setMode("idle");
    console.error("Google Sign-In failed.");
  }

  return (
    <>
      <AnimatePresence>
        {showOverlay && <WelcomeOverlay onEnter={handleEnterOrbit} />}
      </AnimatePresence>

      <div className="relative min-h-screen w-full overflow-hidden bg-void text-text">
        <div className="absolute inset-0 bg-grid opacity-40" />
        {mode === "google-loading" && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-void/80 backdrop-blur-sm">
            <Loader2 className="h-8 w-8 animate-spin text-accent-soft" />
          </div>
        )}

        <div className="absolute inset-0 noise-veil" />
        <Suspense fallback={null}>
          <AmbientField />
        </Suspense>

        <div
          className="
    relative z-10
    mx-auto
    flex
    min-h-screen 
    w-full
    max-w-7xl

    flex-col
    justify-center
    items-center
    

    px-5
   

    lg:flex-row
    lg:items-center
    lg:justify-center
    lg:gap-20
    lg:px-10
  "
        >
          {/* Left: brand + pitch */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-[92%] sm:max-w-md  p-5 pt-20"
          >
            <div className="mb-8 flex items-center gap-2 text-sm tracking-[0.3em] text-accent-soft">
              <Satellite size={16} className="animate-pulse-soft" />
              <span className="font-mono">ORBIT · GTU CONSOLE</span>
            </div>
            <h1 className="text-glow font-display text-4xl font-bold leading-[1.08] sm:text-5xl">
              Your semester,
              <br />
              <span className="text-accent-soft">tracked like telemetry.</span>
            </h1>
            <p className="mt-5 max-w-sm text-muted">
              SPI, CPI and every subject, docked into one console. Built for GTU
              students who'd rather see their progress than dig for it.
            </p>

            <div className="mt-10  h-20 lg:block">
              <Suspense
                fallback={
                  <div className="h-full w-full animate-pulse-soft rounded-full bg-accent-dim/40" />
                }
              >
                <IDBeacon chargeLevel={1} />
              </Suspense>
            </div>
          </motion.div>

          {/* Right: auth card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="panel panel-glow w-full max-w-md rounded-2xl p-8 shadow-[0_0_60px_-15px_rgba(46,111,255,0.35)]"
          >
            <h2 className="font-display text-xl font-semibold text-center">
              Welcome to Orbit
            </h2>

            <div
              className={`mt-6 flex justify-center ${
                busy ? "pointer-events-none opacity-70" : ""
              }`}
            >
              <div className="w-full flex justify-center">
                <div
                  className="w-full max-w-[350px] overflow-hidden rounded-full"
                  style={{ colorScheme: "light" }}
                >
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    theme="filled_black"
                    shape="pill"
                    size="large"
                    text="continue_with"
                    width="350px"
                  />
                </div>
              </div>
            </div>

            <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-faint">
              <span className="h-px flex-1 bg-line" />
              or with email
              <span className="h-px flex-1 bg-line" />
            </div>

            <form
              autoComplete="on"
              onSubmit={handleEmailSubmit}
              className="space-y-4"
              noValidate
            >
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">
                  Email
                </span>
                <div className="group flex items-center gap-2 rounded-xl border border-line outline-none focus:outline-none focus:ring-0 bg-base px-3.5 py-3 transition-all duration-300 focus-within:border-accent focus-within:shadow-[0_0_0_4px_rgba(46,111,255,0.15)]">
                  <Mail
                    size={16}
                    className="text-faint transition-colors group-focus-within:text-accent-soft"
                  />
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gtu.ac.in"
                    className="w-full bg-transparent text-sm text-text outline-none focus:outline-none focus:border-none placeholder:text-faint"
                    autoComplete="email"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">
                  Password
                </span>
                <div className="group flex items-center gap-2 rounded-xl border border-line bg-base px-3.5 py-3 transition-all duration-300 focus-within:border-accent focus-within:shadow-[0_0_0_4px_rgba(46,111,255,0.15)]">
                  <Lock
                    size={16}
                    className="text-faint transition-colors group-focus-within:text-accent-soft"
                  />
                  <input
                    type="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-transparent text-sm text-text outline-none placeholder:text-faint"
                    autoComplete="new-password"
                  />
                </div>
              </label>

              <AnimatePresence>
                {touched && error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-sm text-danger"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={busy}
                className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-accent px-4 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_36px_-8px_rgba(46,111,255,0.65)] disabled:opacity-60 cursor-pointer"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                {mode === "email-loading" ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <>
                    Sign in{" "}
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
}
