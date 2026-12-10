import { categories } from "@/core/utils/mock-data";
import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json(categories);
}
