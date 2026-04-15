import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, User, BadgeCheck } from "lucide-react";

const candidates = [
  {
    id: 1,
    name: "Aarav Sharma",
    party: "Progressive Alliance",
    symbol: "🌟",
  },
  {
    id: 2,
    name: "Diya Reddy",
    party: "National Reform Party",
    symbol: "🕊️",
  },
  {
    id: 3,
    name: "Rohan Mehta",
    party: "People's Development Front",
    symbol: "⚖️",
  },
];

function Vote() {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!selectedCandidate) {
      alert("Please select a candidate before submitting your vote.");
      return;
    }

    navigate("/processing", {
      state: { candidate: selectedCandidate },
    });
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-blue-900">
              SecureVote
            </h1>
            <p className="text-sm text-slate-500">Official Digital Ballot</p>
          </div>

          <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            Voting Session Active
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 rounded-3xl bg-white p-8 shadow-md">
          <h2 className="text-3xl font-bold text-slate-900">Cast Your Vote</h2>
          <p className="mt-2 text-slate-600">
            Select one candidate from the ballot below. Your vote will be
            securely processed and verified.
          </p>
        </div>

        <div className="grid gap-6">
          {candidates.map((candidate) => {
            const isSelected = selectedCandidate?.id === candidate.id;

            return (
              <button
                key={candidate.id}
                type="button"
                onClick={() => setSelectedCandidate(candidate)}
                className={`w-full rounded-3xl border bg-white p-6 text-left shadow-sm transition hover:shadow-md ${
                  isSelected
                    ? "border-blue-700 ring-2 ring-blue-200"
                    : "border-slate-200"
                }`}
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
                      {candidate.symbol}
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">
                        {candidate.name}
                      </h3>
                      <p className="mt-1 text-slate-600">{candidate.party}</p>

                      <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                          <User size={14} />
                          Candidate
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                          <BadgeCheck size={14} />
                          Verified for Ballot
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end">
                    {isSelected ? (
                      <div className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                        <CheckCircle2 size={18} />
                        Selected
                      </div>
                    ) : (
                      <div className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-500">
                        Select
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl bg-white p-6 shadow-md">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Selected Candidate
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {selectedCandidate
                  ? selectedCandidate.name
                  : "No candidate selected"}
              </p>
              <p className="mt-1 text-slate-600">
                {selectedCandidate
                  ? selectedCandidate.party
                  : "Please choose one candidate from the ballot."}
              </p>
            </div>

            <button
              onClick={handleSubmit}
              className="rounded-2xl bg-blue-700 px-8 py-3 font-semibold text-white shadow-md transition hover:bg-blue-800"
            >
              Submit Vote
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Vote;