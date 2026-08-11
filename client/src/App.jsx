import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SignIn from "./components/auth/SignIn.jsx";
import Onboarding from "./components/onboarding/Onboarding.jsx";
import Dashboard from "./components/dashboard/Dashboard.jsx";

export default function App() {
  const [stage, setStage] = useState("loading");
  // auth | onboarding | dashboard
  const [account, setAccount] = useState(null);
  const [student, setStudent] = useState(null);

  useEffect(() => {
    async function checkLogin() {
      const token = localStorage.getItem("token");

      if (!token) {
        setStage("auth");
        return;
      }

      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.success) {
          if (data.newUser) {
            setAccount({
              user: data.user,
            });

            setStage("onboarding");
          } else {
            setAccount({
              user: data.user,
            });

            setStudent(data.student);
            setStage("dashboard");
          }
        } else {
          setStage("auth");
        }
      } catch (err) {
        console.error(err);
        localStorage.removeItem("token");
        setStage("auth");
      }
    }

    checkLogin();
  }, []);

  async function handleAuthenticated(data) {
    localStorage.setItem("token", data.token);

    setStage("loading");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      });

      const me = await res.json();

      if (!me.success) {
        setStage("auth");
        return;
      }

      if (me.newUser) {
        setAccount({
          user: me.user,
        });

        setStage("onboarding");
      } else {
        setAccount({
          user: me.user,
        });

        setStudent(me.student);
        setStage("dashboard");
      }
    } catch (err) {
      console.error(err);
      setStage("auth");
    }
  }
  async function handleOnboarded(profile) {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/students`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name: profile.name,
          enrollment: profile.enrollment,
          spi: profile.spi,
          cpi: profile.cpi,
          semester: profile.semester,
          branch: profile.branch,
        }),
      });

      const data = await res.json();

      console.log(data);

      if (!data.success) {
        alert("bruh");
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      setStudent(data.student);
      setStage("dashboard");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  function handleSignOut() {
    localStorage.removeItem("token");
    setAccount(null);
    setStudent(null);
    setStage("auth");
  }

  function handleRecalibrate() {
    setStage("onboarding");
  }

  if (stage === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-accent border-t-transparent" />
      </div>
    );
  }

  function handleBackToSignIn() {
    localStorage.removeItem("token");
    localStorage.removeItem("onboarding");

    setAccount(null);
    setStudent(null);
    setStage("auth");
  }

  return (
    <AnimatePresence mode="wait">
      {stage === "auth" && (
        <motion.div
          key="auth"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <SignIn onAuthenticated={handleAuthenticated} />
        </motion.div>
      )}

      {stage === "onboarding" && account && (
        <motion.div
          key="onboarding"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Onboarding
            account={account}
            onComplete={handleOnboarded}
            onBackToSignIn={handleBackToSignIn}
          />
        </motion.div>
      )}
      {stage === "dashboard" && student && (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Dashboard
            student={student}
            onSignOut={handleSignOut}
            onRecalibrate={handleRecalibrate}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
