"use client";

import { motion } from "framer-motion";
import {
  Search,
  Users,
  GitFork,
  BarChart3,
  Download,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Search Profiles",
    description:
      "Look up any GitHub username and instantly fetch their profile and repository data.",
  },
  {
    icon: Users,
    title: "Browse Users",
    description:
      "View all stored profiles in a clean card layout with sorting and filtering.",
  },
  {
    icon: GitFork,
    title: "Repository Analysis",
    description:
      "Explore repositories with detailed tables, language breakdowns, and star tracking.",
  },
  {
    icon: BarChart3,
    title: "Language Charts",
    description:
      "Visualize programming language distribution with interactive pie charts.",
  },
  {
    icon: Download,
    title: "Export Data",
    description:
      "Download repository data as CSV for further analysis and reporting.",
  },
  {
    icon: Clock,
    title: "Recent Activity",
    description:
      "Stay updated with recently added profiles and dashboard overviews.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight">
            Everything you need to analyze profiles
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Powerful features to help you understand GitHub profiles and
            repositories at a glance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border bg-card p-6 hover:shadow-sm transition-shadow duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
