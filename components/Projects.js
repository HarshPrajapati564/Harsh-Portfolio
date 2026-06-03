"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiLoader } from "react-icons/fi";
import { useInView } from "../hooks/useInView";
import SectionBadge, { SectionHeader } from "./ui/SectionBadge";
import { getProjects } from "../data/projects";
import { getImageOverride } from "../lib/extractMeta";

function ProjectCard({ project, index, isInView }) {
  const { url, image: configImage, imageFit: configFit } = project;
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const fallbackImage = getImageOverride(url, configImage);

      try {
        const res = await fetch(`/api/project-preview?url=${encodeURIComponent(url)}`);
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (!cancelled) {
          setMeta({
            ...data,
            image: data.image || fallbackImage,
            imageFit: data.imageFit || configFit || "cover",
          });
        }
      } catch {
        if (!cancelled) {
          const host = new URL(url).hostname.replace("www.", "");
          setMeta({
            url,
            title: host,
            description: `Live project at ${host}`,
            keywords: ["Web App", "Production"],
            image:
              fallbackImage ||
              `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`,
            imageFit: configFit || (fallbackImage ? "contain" : "cover"),
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [url, configImage, configFit]);

  const hostname = (() => {
    try {
      return new URL(url).hostname.replace("www.", "");
    } catch {
      return url;
    }
  })();

  const fit = meta?.imageFit === "contain" ? "object-contain" : "object-cover";
  const imageBg =
    meta?.imageFit === "contain" ? "bg-[#0a0a0a]" : "bg-[#0a0a0a]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col glass-card rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/30 transition-colors"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`block relative aspect-[16/10] overflow-hidden ${imageBg}`}
      >
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center text-white/40">
            <FiLoader className="w-8 h-8 animate-spin" />
          </div>
        ) : meta?.image && !imgError ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={meta.image}
            alt={meta.title || hostname}
            className={`w-full h-full ${fit} ${meta.imageFit === "contain" ? "p-8" : "object-top"} transition-transform duration-500 group-hover:scale-105`}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900/40 to-blue-900/40">
            <span className="text-4xl font-bold text-white/20">
              {hostname[0]?.toUpperCase()}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 pointer-events-none" />
        <span className="absolute bottom-3 left-3 text-xs text-white/70 bg-black/50 px-2 py-1 rounded-md backdrop-blur-sm">
          {hostname}
        </span>
      </a>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
          {loading ? "Loading…" : meta?.title || hostname}
        </h3>
        <p className="text-sm text-white/55 mb-4 flex-1 leading-relaxed line-clamp-3">
          {meta?.description || `Production website — ${hostname}`}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {(meta?.keywords || []).slice(0, 6).map((kw) => (
            <span
              key={kw}
              className="px-2.5 py-1 text-xs rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-200/90"
            >
              {kw}
            </span>
          ))}
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-purple-400 hover:text-purple-300"
        >
          View live site
          <FiExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { ref, isInView } = useInView();
  const projects = getProjects();

  return (
    <section id="projects" ref={ref} className="section-pad relative px-4 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          isInView={isInView}
          badge={<SectionBadge label="Portfolio" color="cyan" />}
          title="Live"
          highlight="Projects"
          description="Real client & production sites — cover images and keywords are fetched from each URL"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.url} project={project} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
