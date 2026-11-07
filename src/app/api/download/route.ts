import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "private-assets",
      "The_Self_Mastery_Guide_OurlifeReset.pdf"
    );

    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: "Deliverable file not found on server." },
        { status: 404 }
      );
    }

    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="The_Self_Mastery_Guide_OurlifeReset.pdf"',
        "Content-Length": fileBuffer.length.toString(),
        "Cache-Control": "public, max-age=3600"
      }
    });
  } catch (error: any) {
    console.error("Free guide download error:", error?.message);
    return NextResponse.json(
      { error: "Unable to download the guide right now. Please try again." },
      { status: 500 }
    );
  }
}
