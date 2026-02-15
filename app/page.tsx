"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  CheckCircle,
  Cloud,
  Cpu,
  Dock,
  Settings,
  Moon,
  Sun,
  Loader2,
} from "lucide-react";

/* Animation Variants */

const pageVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 40 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

export default function Home() {
  const { theme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(85);
  const [status, setStatus] = useState("Running Successfully");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  /* Button Handler */
  const handleCheck = async () => {
    setLoading(true);
    setStatus("Checking Pipeline...");
    setProgress(25);

    await new Promise((r) => setTimeout(r, 1500));

    setProgress(100);
    setStatus("Running Successfully");
    setLoading(false);

    toast.success("Pipeline Healthy 🚀", {
      description: "All stages passed successfully",
    });

    setTimeout(() => setProgress(85), 700);
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="show"
      className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Animated Card */}
      <motion.div variants={cardVariants}>
        <Card className="w-full max-w-md rounded-2xl border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
          {/* Header */}
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <motion.h1
              variants={itemVariants}
              className="text-xl font-semibold"
            >
              🚀 Jenkins Pipeline
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2"
            >
              <Badge className="bg-emerald-500 text-emerald-950 dark:bg-emerald-600 dark:text-white">
                LIVE
              </Badge>

              {/* Theme Toggle */}
              <motion.div whileHover={{ rotate: 15 }} whileTap={{ scale: 0.9 }}>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </Button>
              </motion.div>
            </motion.div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Status */}
            <motion.div
              variants={itemVariants}
              className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Current Status
              </p>

              <motion.div
                key={status}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2 font-medium text-emerald-600 dark:text-emerald-400"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {status}
              </motion.div>

              {/* Progress */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <motion.div
                  className="h-full bg-emerald-500"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            {/* Info Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-3 text-sm"
            >
              <InfoMotion>
                <InfoBox icon={<Cpu size={16} />} label="Node.js + Express" />
              </InfoMotion>

              <InfoMotion>
                <InfoBox icon={<Dock size={16} />} label="Docker" />
              </InfoMotion>

              <InfoMotion>
                <InfoBox icon={<Settings size={16} />} label="Jenkins CI/CD" />
              </InfoMotion>

              <InfoMotion>
                <InfoBox icon={<Cloud size={16} />} label="Cloud Hosting" />
              </InfoMotion>
            </motion.div>

            {/* Button */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                disabled={loading}
                onClick={handleCheck}
                className="w-full rounded-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Check Pipeline
                  </>
                )}
              </Button>
            </motion.div>

            {/* Footer */}
            <motion.p
              variants={itemVariants}
              className="pt-2 text-center text-xs text-zinc-500 dark:text-zinc-400"
            >
              © 2026 | DevOps Dashboard 🚀
            </motion.p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

/* Animated Info Wrapper */
function InfoMotion({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.06 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {children}
    </motion.div>
  );
}

/* Info Box */
function InfoBox({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950 shadow-sm">
      <div className="text-zinc-700 dark:text-zinc-300">{icon}</div>

      <span className="text-zinc-700 dark:text-zinc-200">{label}</span>
    </div>
  );
}
