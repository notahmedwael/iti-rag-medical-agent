"use client";

import { useState } from "react";
import {
  Activity,
  Brain,
  FileText,
  Shield,
  Upload,
  AlertTriangle,
  Building2,
} from "lucide-react";

export default function Home() {
  const [symptoms, setSymptoms] = useState("");
  const [mriDescription, setMriDescription] = useState("");
  const [imageBase64, setImageBase64] = useState("");
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImageBase64(reader.result as string);
    };

    reader.readAsDataURL(file);
  }

  async function submit() {
    if (!symptoms.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/medical-agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          symptoms,
          mriDescription,
          imageBase64,
        }),
      });

      const data = await res.json();

      setResponse(data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#030712] text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.15),transparent_40%)]" />
      <div className="absolute top-0 left-1/3 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-[420px] shrink-0">
            <div className="sticky top-8 space-y-6">
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[32px] p-8 shadow-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-400/20 text-emerald-300 text-sm mb-6">
                  <Activity className="w-4 h-4" />
                  AI Clinical Assistant
                </div>

                <h1 className="text-5xl font-black leading-tight tracking-tight">
                  Multi-Modal
                  <span className="block text-emerald-400">
                    Medical Agent
                  </span>
                </h1>

                <p className="text-zinc-400 mt-5 leading-relaxed">
                  Analyze symptoms, MRI descriptions, and scan imagery with an AI-powered clinical support workflow.
                </p>
              </div>

              <div className="backdrop-blur-xl bg-amber-500/10 border border-amber-400/20 rounded-3xl p-5">
                <div className="flex gap-3 items-start">
                  <AlertTriangle className="w-5 h-5 text-amber-300 mt-0.5" />

                  <div>
                    <p className="font-semibold text-amber-200">
                      Medical Disclaimer
                    </p>

                    <p className="text-sm text-amber-100/70 mt-1 leading-relaxed">
                      This system does not provide medical diagnosis or prescriptions. Always consult a qualified healthcare professional.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] p-8 shadow-2xl">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-3">
                    Symptoms & Patient Notes
                  </label>

                  <textarea
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe symptoms, duration, severity, or any relevant observations..."
                    className="w-full h-44 resize-none rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-4 outline-none transition-all focus:border-emerald-400/40 focus:ring-4 focus:ring-emerald-500/10 text-zinc-100 placeholder:text-zinc-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-3">
                    MRI / Scan Description
                  </label>

                  <textarea
                    value={mriDescription}
                    onChange={(e) => setMriDescription(e.target.value)}
                    placeholder="Add radiology notes, MRI findings, or scan descriptions..."
                    className="w-full h-36 resize-none rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-4 outline-none transition-all focus:border-cyan-400/40 focus:ring-4 focus:ring-cyan-500/10 text-zinc-100 placeholder:text-zinc-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-3">
                    Upload MRI / Scan Image
                  </label>

                  <label className="group flex items-center justify-center w-full border border-dashed border-white/15 rounded-3xl h-40 bg-white/[0.03] hover:bg-white/[0.05] transition-all cursor-pointer overflow-hidden relative">
                    {imageBase64 ? (
                      <img
                        src={imageBase64}
                        alt="Uploaded scan"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center">
                        <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform">
                          <Upload className="w-6 h-6" />
                        </div>

                        <p className="font-medium text-zinc-200">
                          Upload medical imagery
                        </p>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <button
                  onClick={submit}
                  disabled={loading}
                  className="h-14 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-bold text-lg transition-all hover:scale-[1.01] active:scale-[0.99] shadow-[0_0_40px_rgba(16,185,129,0.25)] disabled:opacity-50"
                >
                  {loading ? "Analyzing Case..." : "Analyze Medical Case"}
                </button>
              </div>
            </div>

            {response && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <ResultCard title="AI Response" icon={<Brain className="w-5 h-5" />}>
                  <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                    {response.response}
                  </p>
                </ResultCard>

                <ResultCard title="Case Summary" icon={<FileText className="w-5 h-5" />}>
                  <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                    {response.summary}
                  </p>
                </ResultCard>

                <ResultCard title="Safe Insights" icon={<Shield className="w-5 h-5" />}>
                  <ul className="space-y-3">
                    {response.safe_insights?.map((insight: string, index: number) => (
                      <li
                        key={index}
                        className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 text-zinc-300"
                      >
                        {insight}
                      </li>
                    ))}
                  </ul>
                </ResultCard>

                <ResultCard title="Risk Flags" icon={<AlertTriangle className="w-5 h-5" />}>
                  <ul className="space-y-3">
                    {response.risk_flags?.map((flag: string, index: number) => (
                      <li
                        key={index}
                        className="bg-red-500/10 border border-red-400/10 rounded-2xl p-4 text-red-200"
                      >
                        {flag}
                      </li>
                    ))}
                  </ul>
                </ResultCard>

                {response.hospitals?.length > 0 && (
                  <div className="xl:col-span-2">
                    <ResultCard
                      title="Nearby Hospitals"
                      icon={<Building2 className="w-5 h-5" />}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {response.hospitals.map((hospital: any, index: number) => (
                          <div
                            key={index}
                            className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 hover:border-emerald-400/20 transition-all"
                          >
                            <p className="font-semibold text-lg text-white">
                              {hospital.name}
                            </p>

                            <p className="text-zinc-400 mt-2">
                              {hospital.location}
                            </p>
                          </div>
                        ))}
                      </div>
                    </ResultCard>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function ResultCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] p-7 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-400/10 flex items-center justify-center text-emerald-300">
          {icon}
        </div>

        <h2 className="text-2xl font-bold text-white">
          {title}
        </h2>
      </div>

      {children}
    </div>
  );
}