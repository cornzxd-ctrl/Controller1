"use client";

import { useRouter } from "next/navigation";

export default function DesignerStep3Page() {
  const router = useRouter();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Designer — Step 3</h2>

      <p className="text-gray-600 mb-4">
        This page will handle final refinement and advanced preview options.
      </p>

      <div className="flex gap-3">

        {/* Back to Step 2 */}
        <button
          onClick={() => router.push("/designer/step2")}
          className="px-6 py-3 bg-gray-700 text-white rounded"
        >
          ← Back to Step 2
        </button>

        {/* Continue (placeholder future step or summary) */}
        <button
          onClick={() => router.push("/designer")}
          className="px-6 py-3 bg-blue-600 text-white rounded"
        >
          Finish Designer →
        </button>

        {/* Return to Builder */}
        <button
          onClick={() => router.push("/builder/step6")}
          className="px-6 py-3 bg-black text-white rounded"
        >
          Return to Builder
        </button>
      </div>
    </div>
  );
}
