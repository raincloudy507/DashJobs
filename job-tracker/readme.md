job-tracker/
├── prisma/
│   └── schema.prisma
├── public/
├── src/
│   ├── app/
│   │   ├── api/applications/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ApplicationForm.tsx
│   │   ├── ApplicationTable.tsx
│   │   └── StatusBadge.tsx
│   └── lib/
│       └── prisma.ts
├── .env
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md

// Create + Get
import { prisma } from "../../../lib/prisma";
// import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const apps = await prisma.application.findMany({
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json(apps);
  } catch (err: any) {
    console.error("API ERROR:", err)
    return NextResponse.json(
      { error: err.message }, { status: 500 });
  }
}


export async function POST(req: Request) {
  try {
    app.post("/api/jobs", (req, res) => {
    console.log("Incoming job:", req.body);
    res.json({ status: "ok" });
    });

    const data = await req.json();

    const app = await prisma.application.create({
      data
    });

    return NextResponse.json(app, {
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}

// Update + Delete

// import { prisma } from "../../../lib/prisma";
// import { prisma } from "@/lib/prisma";
// import { NextResponse } from "next/server";

// export async function PUT(req: Request, { params }: any) {
//   const data = await req.json();

//   const updated = await prisma.application.update({
//     where: { id: params.id },
//     data
//   });

//   return NextResponse.json(updated);
// }

// export async function DELETE(_: Request, { params }: any) {
//   await prisma.application.delete({
//     where: { id: params.id }
//   });

//   return NextResponse.json({ success: true });
// }