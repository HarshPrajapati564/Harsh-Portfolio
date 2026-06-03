/**
 * Add any live project URL — cover & keywords are fetched automatically.
 * Use an object when Microlink screenshots fail or you want a custom cover:
 *
 * { url: "https://example.com/", image: "https://example.com/cover.png" }
 */
export const PROJECTS = [
  "https://printlabx.com/",
  {
    url: "https://edutorapp.com/",
    image: "https://edutorapp.com/images/edutor.png",
  },
  "https://nfsenterprise.com/",
  "https://www.cscpalanpur.org/",
];

export function parseProject(entry) {
  if (typeof entry === "string") {
    return { url: entry, image: null, imageFit: "cover" };
  }
  return {
    url: entry.url,
    image: entry.image || null,
    imageFit: entry.imageFit || (entry.image ? "contain" : "cover"),
  };
}

export function getProjects() {
  return PROJECTS.map(parseProject);
}

/** @deprecated Use getProjects() — kept for simple imports */
export const PROJECT_URLS = getProjects().map((p) => p.url);
