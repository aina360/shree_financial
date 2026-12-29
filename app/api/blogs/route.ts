import { connection, NextResponse } from "next/server";
import { fetchLiveBlogs } from "@/lib/blogs";

export async function GET(request: Request) {
  // Opt out of build-time prerendering so the feed is fetched live on every request
  // (otherwise the build bakes in an empty list and the news widgets stay blank in production).
  await connection();

  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit")) || 32;

  try {
    const articles = await fetchLiveBlogs();
    return NextResponse.json({ articles: articles.slice(0, limit) });
  } catch (error) {
    console.error("Failed to fetch live blogs", error);
    return NextResponse.json({ articles: [] }, { status: 500 });
  }
}
