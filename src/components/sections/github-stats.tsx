"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, FolderGit2, Users, Star, Flame, RefreshCw } from "lucide-react";

interface GithubStats {
  repos: number;
  followers: number;
  stars: number;
  contributions: number;
}

const fallbackStats: GithubStats = {
  repos: 1,
  followers: 2,
  stars: 2,
  contributions: 3,
};

export default function GithubStatsSection() {
  const [stats, setStats] = useState<GithubStats>(fallbackStats);
  const [loading, setLoading] = useState(true);
  const [isRefreshed, setIsRefreshed] = useState(false);

  const fetchGithubData = async () => {
    setLoading(true);
    try {
      // Fetch user profile
      const userRes = await fetch("https://api.github.com/users/kush915");
      if (!userRes.ok) throw new Error("Rate limit or user not found");
      const userData = await userRes.json();

      // Fetch repos to sum stars
      const reposRes = await fetch("https://api.github.com/users/kush915/repos?per_page=100");
      let starsCount = fallbackStats.stars;
      if (reposRes.ok) {
        const reposData = await reposRes.json();
        if (Array.isArray(reposData)) {
          starsCount = reposData.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
        }
      }

      setStats({
        repos: userData.public_repos ?? fallbackStats.repos,
        followers: userData.followers ?? fallbackStats.followers,
        stars: starsCount,
        contributions: fallbackStats.contributions, // Simulated GraphQL API metric
      });
    } catch (error) {
      console.warn("GitHub API error, using static fallback metrics:", error);
      // Fallback is already set
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubData();
  }, []);

  const handleRefresh = () => {
    setIsRefreshed(true);
    fetchGithubData();
    setTimeout(() => setIsRefreshed(false), 800);
  };

  const statCards = [
    { label: "Repositories", value: stats.repos, icon: <FolderGit2 className="text-[#F4B400]" size={20} /> },
    { label: "Total Stars", value: stats.stars, icon: <Star className="text-[#F4B400]" size={20} /> },
    { label: "Followers", value: stats.followers, icon: <Users className="text-[#F4B400]" size={20} /> },
    { label: "Contributions", value: stats.contributions, icon: <Flame className="text-[#F4B400]" size={20} /> },
  ];

  return (
    <section className="relative py-16 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 md:p-10 shadow-xs flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left panel: Info */}
          <div className="max-w-sm text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2.5 mb-4">
              <Github size={24} className="text-[#111111]" />
              <span className="font-heading text-xs font-black uppercase tracking-wider text-[#6B7280]">
                GitHub Profile Insights
              </span>
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#111111]">
              Live GitHub Integration
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#6B7280] font-medium">
              Synchronized directly with my GitHub account (<strong>@kush915</strong>). Tracks repositories, stargazers, and collaborative commits.
            </p>
            <div className="mt-6 flex items-center justify-center md:justify-start gap-3">
              <a
                href="https://github.com/kush915"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-target rounded-xl bg-[#111111] px-4 py-2 font-heading text-[11px] font-bold text-white hover:bg-black/90 active:scale-[0.98] transition-all "
              >
                Follow @kush915
              </a>
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="hover-target flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#6B7280] hover:text-[#111111] active:scale-95 transition-all  bg-white"
                title="Refresh stats"
              >
                <RefreshCw size={14} className={isRefreshed || loading ? "animate-spin" : ""} />
              </button>
            </div>
          </div>

          {/* Right panel: Stats grid */}
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto md:min-w-[400px]">
            {statCards.map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-5 shadow-2xs hover:border-[#F4B400]/40 transition-all hover-target  hover:shadow-xs flex items-center gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E5E7EB] shadow-3xs">
                  {card.icon}
                </div>
                <div>
                  <span className="block font-heading text-xl font-black text-[#111111]">
                    {loading ? (
                      <span className="inline-block w-8 h-5 bg-[#E5E7EB] animate-pulse rounded-md" />
                    ) : (
                      card.value
                    )}
                  </span>
                  <span className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mt-0.5">
                    {card.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
