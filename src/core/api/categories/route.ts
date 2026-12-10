import { categories } from "@/core/utils/mock-data";
import { NextResponse } from "next/server";

export function GETCATEGORIES() {
  return NextResponse.json(categories);
}
