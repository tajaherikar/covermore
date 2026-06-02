import { NextResponse } from "next/server";
import { mockPolicies } from "@/lib/mockData";

export async function GET() {
  return NextResponse.json(mockPolicies);
}
