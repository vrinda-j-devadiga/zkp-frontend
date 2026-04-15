import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LoaderCircle, CheckCircle2 } from "lucide-react";

const steps = [
  "Preparing vote...",
  "Loading verification data...",
  "Sending vote to server...",
  "Verifying vote...",
];

function Processing() {
  const navigate = useNavigate();
  const location = useLocation();
  const candidate = location.state?.candidate;

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!candidate) {
      navigate("/vote");
      return;
    }

    const processVote = async () => {
      try {
        for (let i = 0; i < steps.length; i++) {
          setCurrentStep(i);
          await new Promise((res) => setTimeout(res, 1000));
        }

        const payload = {
          vote: candidate.id,
        };

        const response = await fetch("http://localhost:3000/vote", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await response.json();

        if (response.ok && data.success) {
          navigate("/success", {
            state: { candidate, votes: data.votes },
          });
        } else {
          console.error("Backend error:", data);
          alert(`Vote failed: ${data.message || "Unknown backend error"}`);
          navigate("/vote");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        alert(`Server error: ${error.message}`);
        navigate("/vote");
      }
    };

    processVote();
  }, [candidate, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-6">
      <div className="w-full max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl">
        <LoaderCircle className="mx-auto animate-spin text-blue-700" size={60} />

        <h1 className="mt-6 text-3xl font-bold">Processing Vote</h1>

        <p className="mt-4 text-gray-600">{steps[currentStep]}</p>

        <div className="mt-6 space-y-2 text-left">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-3">
              {index < currentStep ? (
                <CheckCircle2 className="text-green-600" />
              ) : (
                <div className="h-5 w-5 rounded-full border" />
              )}
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Processing;