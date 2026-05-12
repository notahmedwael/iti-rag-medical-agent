import { NextResponse } from "next/server";
import { runMedicalAgent } from "@/lib/agent";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = await runMedicalAgent({
      symptoms: body.symptoms,
      mriDescription: body.mriDescription,
      imageBase64: body.imageBase64,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}