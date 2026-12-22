"use client";

import { useState } from "react";

export default function Home() {
  const [repoUrl, setRepoUrl] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  async function handleStart() {
    // fake question for testing
    setQuestion("Why did you choose this database for your project?");

    // real version: uncomment when the backend endpoint is ready
    // const res = await fetch("http://localhost:5000/question", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ repo_url: repoUrl }),
    // });
    // const data = await res.json();
    // setQuestion(data.question);
  }

  async function handleSubmit() {
    // for testing
    console.log("Answer:", answer);

    // later: send the answer to the /answer endpoint
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gray-50 p-8 text-lg">
      <h1 className="absolute top-6 left-8 text-3xl font-semibold">[Project Name]</h1>

      <div className="w-full max-w-xl">
        <div className="flex gap-2">
          <input
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-400"
            placeholder="Paste a GitHub repo link"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
          />
          <button
            className="bg-neutral-900 hover:bg-neutral-700 text-white rounded-lg px-5 py-2"
            onClick={handleStart}
          >
            Start
          </button>
        </div>

        {question && (
          <div className="mt-8">
            <p className="text-xl">{question}</p>

            <textarea
              className="mt-4 w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-400"
              rows={4}
              placeholder="Type your answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />

            <button
              className="mt-2 bg-neutral-900 hover:bg-neutral-700 text-white rounded-lg px-5 py-2"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
        )}
      </div>
    </main>
  );
} 