import { prisma } from "../../../lib/prisma";
import { NextResponse } from "next/server";

// ✅ GET all jobs
export async function GET() {
  try {
    const apps = await prisma.application.findMany({
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json(apps);
  } catch (err: any) {
    console.error("API ERROR:", err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}

// ✅ POST new job
export async function POST(req: Request) {
  try {
    const data = await req.json();
    console.log("📥 Incoming data:", data);
    // ✅ Basic validation
    if (!data.title || !data.url) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const existing = await prisma.application.findFirst({
      where: { jobUrl: data.url }
    });

    if (existing) {
        return NextResponse.json({ duplicate: true });
    }

    const newApp = await prisma.application.create({
      data:
      {
        jobTitle: data.title,
        jobUrl: data.url
        // location: data.location ?? null
      }
    });

    return NextResponse.json(newApp, {
      status: 201,
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });

  } catch (err: any) {
    console.error("POST ERROR:", err);
    return NextResponse.json(
      { error: "Failed to create" },
      { status: 500 }
    );
  }
}

// ✅ Handle CORS preflight (important for Chrome extension)
export async function OPTIONS() {
  return NextResponse.json({}, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}