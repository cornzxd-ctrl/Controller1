"use client";

import { useBusinessProfile } from "@/context/BusinessProfileContext";
import { useController } from "@/context/ControllerContext";
import ExperienceFrame from "@/components/designer/ExperienceFrame";
import Link from "next/link";

export default function DesignerPage() {
  const { profile } = useBusinessProfile();
  const { controllerEnabled } = useController();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Designer (Live Preview)</h1>
        <Link className="underline" href="/controller">
          Open Controller →
        </Link>
      </div>

      {/* Controller status */}
      <div
        className={`p-3 rounded border ${
          controllerEnabled
            ? "bg-green-100 border-green-400 text-green-700"
            : "bg-red-100 border-red-400 text-red-700"
        }`}
      >
        Controller Status:{" "}
        <strong>{controllerEnabled ? "ACTIVE" : "INACTIVE"}</strong>
      </div>

      <ExperienceFrame>
        <div className="space-y-6">
          {/* BUSINESS */}
          <section className="border rounded p-4 bg-black/5">
            <h2 className="text-xl font-semibold">Business Summary</h2>
            <p className="font-medium">
              {profile.business.name || "Business Name"}
            </p>
            <p className="opacity-80">{profile.business.description}</p>
            <p className="text-sm opacity-70">
              Industry: {profile.business.industry || "N/A"}
            </p>
          </section>

          {/* SERVICES */}
          <section className="border rounded p-4 bg-black/5">
            <h2 className="text-xl font-semibold mb-2">Services Preview</h2>

            {profile.services.length === 0 ? (
              <p className="opacity-70">No services added yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {profile.services.map((service) => (
                  <div key={service.id} className="border rounded p-3 bg-white/80">
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="opacity-80">{service.description}</p>
                    <span className="text-xs uppercase opacity-80">
                      {service.pricingStyle}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* QUOTE BEHAVIOR */}
          <section className="border rounded p-4 bg-black/5">
            <h2 className="text-xl font-semibold">Quote Behavior Preview</h2>

            <p>
              Quote Type:{" "}
              <span className="font-semibold">
                {profile.quoteBehavior.quoteType}
              </span>
            </p>

            <div className="mt-2">
              <h4 className="font-medium">Required Fields</h4>

              {Object.entries(profile.quoteBehavior.requiredCustomerFields).map(
                ([key, value]) => (
                  <div key={key}>
                    {value ? "✔️" : "❌"} {key}
                  </div>
                )
              )}
            </div>

            {profile.quoteBehavior.extraQuestions.length > 0 && (
              <div className="mt-3">
                <h4 className="font-medium">Extra Questions</h4>
                {profile.quoteBehavior.extraQuestions.map((q, i) => (
                  <p key={i}>• {q}</p>
                ))}
              </div>
            )}
          </section>

          {/* EXPERIENCE */}
          <section className="border rounded p-4 bg-black/5">
            <h2 className="text-xl font-semibold">Experience Style</h2>
            <p>Tone: {profile.experience.tone}</p>
            <p>Detail Level: {profile.experience.detailLevel}</p>
            <p>Mobile Priority: {profile.experience.mobilePriority ? "Yes" : "No"}</p>
          </section>
        </div>
      </ExperienceFrame>
    </div>
  );
}
