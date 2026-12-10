import { getPosts } from "@/core/apis/api";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const data = await getPosts(request.nextUrl.searchParams);
  return NextResponse.json(data);
}
