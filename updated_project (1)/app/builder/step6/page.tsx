"use client";
import { useRouter } from "next/navigation";

export default function Step6Page() {
  const router = useRouter();

  const goToDesigner = () => {
    console.log("Going to designer step 1…");
    router.push("/designer/step1");
  };
  

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold">Step 6 - Finalize</h1>

      <button
        type="button"
        onClick={goToDesigner}
        className="mt-6 px-6 py-3 rounded bg-blue-600 text-white"
      >
        Continue to Designer
      </button>
    </div>
  );
}
