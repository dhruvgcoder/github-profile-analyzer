"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, GitBranch, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function HeroSection() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      router.push(`/users/${username.trim()}`);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-20 flex flex-col justify-center min-h-screen w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="my-auto space-y-6"
        >
          {/* Minimalist Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border bg-muted/40 text-xs font-medium text-muted-foreground mb-4">
            <GitBranch className="w-3.5 h-3.5" />
            <span>GitHub Profile Analyzer</span>
          </div>

          {/* Clean Heading */}
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight">
            Analyze GitHub
            <br />
            <span className="text-primary font-extrabold">Profiles Instantly</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed font-normal">
            Search any GitHub username to view detailed profiles, repositories,
            language statistics, and more. All data is cached locally.
          </p>

          {/* Minimal Form */}
          <form
            onSubmit={handleSearch}
            className="mt-8 max-w-md mx-auto flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter GitHub username..."
                className="pl-10 h-11 bg-background"
              />
            </div>
            <Button type="submit" className="h-11 px-5" disabled={!username.trim()}>
              Search
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </form>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard")}
            >
              View Dashboard
            </Button>
            <Button
              variant="ghost"
              onClick={() => router.push("/users")}
            >
              Browse Profiles
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Minimal Scroll down indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer z-20 flex flex-col items-center gap-1 text-muted-foreground/60 hover:text-muted-foreground transition-colors"
        onClick={() => {
          document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[10px] font-semibold tracking-widest uppercase">Learn More</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
