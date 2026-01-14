"use client";

import { useRouter } from "next/navigation";

export default function DesignerStep1Page() {
  const router = useRouter();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Designer — Step 1</h2>

      <p className="text-gray-600 mb-4">
        UI changes will start reflecting based on Builder data.
      </p>

      <button
        onClick={() => router.push("/designer/step2")}
        className="px-6 py-3 bg-blue-600 text-white rounded"
      >
        Continue to Step 2
      </button>
    </div>
  );
}
