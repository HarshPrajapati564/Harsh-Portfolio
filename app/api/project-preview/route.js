import { NextResponse } from "next/server";
import { fetchProjectMeta } from "../../../lib/extractMeta";
import { getProjects } from "../../../data/projects";

function urlsMatch(a, b) {
  try {
    return new URL(a).href.replace(/\/$/, "") === new URL(b).href.replace(/\/$/, "");
  } catch {
    return false;
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "url is required" }, { status: 400 });
  }

  const project = getProjects().find((p) => urlsMatch(p.url, url));

  try {
    const meta = await fetchProjectMeta(url, {
      imageOverride: project?.image ?? null,
      imageFit: project?.imageFit ?? "cover",
    });
    return NextResponse.json(meta);
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch project preview" },
      { status: 500 }
    );
  }
}
