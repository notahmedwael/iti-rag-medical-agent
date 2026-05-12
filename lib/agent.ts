import { openai } from "./openai";
import { addMessage, getMemoryContext } from "./memory";
import { searchHospitals } from "./hospital-search";
import { storeCase } from "./csv";

type AgentInput = {
  symptoms: string;
  mriDescription?: string;
  imageBase64?: string;
};

export async function runMedicalAgent(input: AgentInput) {
  const memory = getMemoryContext();

  const userContent = [
    {
      type: "text",
      text: `
Symptoms:
${input.symptoms}

MRI Description:
${input.mriDescription || "None"}

Summary Memory:
${memory.summaryMemory}

Recent Messages:
${memory.recentMessages
  .map((m) => `${m.role}: ${m.content}`)
  .join("\n")}
      `,
    },
  ];

  if (input.imageBase64) {
    userContent.push({
      type: "image_url",
      image_url: {
        url: input.imageBase64,
      },
    } as any);
  }

  const completion = await openai.chat.completions.create({
    model: "gpt-5-mini",
    response_format: { type: "json_object" },

    messages: [
      {
        role: "system",
        content: `
You are a safe medical AI assistant.

Rules:
- NEVER provide diagnosis
- NEVER prescribe medication
- NEVER claim certainty
- Provide educational insights only
- Always include:
"This is not a medical diagnosis. Consult a doctor."

You can decide whether:
- hospital search is needed
- case storage is needed

Return ONLY valid JSON in this exact format:

{
  "summary": "",
  "safe_insights": [],
  "risk_flags": [],
  "needs_hospital_search": false,
  "store_case": true,
  "response": ""
}
        `,
      },

      {
        role: "user",
        content: userContent as any,
      },
    ],
  });

  const content = completion.choices[0].message.content;

  if (!content) {
    throw new Error("No response");
  }

  const parsed = JSON.parse(content);

  let hospitals = [];

  if (parsed.needs_hospital_search) {
    hospitals = await searchHospitals(input.symptoms);
  }

  if (parsed.store_case) {
    storeCase({
      symptoms: input.symptoms,
      summary: parsed.summary,
      riskFlags: parsed.risk_flags,
    });
  }

  addMessage({
    role: "user",
    content: input.symptoms,
  });

  addMessage({
    role: "assistant",
    content: parsed.response,
  });

  return {
    ...parsed,
    hospitals,
  };
}