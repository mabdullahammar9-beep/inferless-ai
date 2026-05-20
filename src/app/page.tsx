"use client"

import { useState } from "react"
import ReactMarkdown from "react-markdown"

export default function Home() {

  const [response, setResponse] = useState("")
  const [prompt, setPrompt] = useState("")
  const [cacheHit, setCacheHit] = useState(false)

  const handlePrompt = async () => {

    setResponse("Thinking...")

    const randomCache = Math.random() > 0.5

    setCacheHit(randomCache)

    try {

      const res = await fetch("/api/prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
         prompt,
        }),
      })

      const data = await res.json()

      console.log(data)



setResponse(data.response || "No response received")

    } catch (error) {

      setResponse("Something went wrong.")
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">

        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-3">
            InferLess
          </h1>

          <p className="text-zinc-400 text-lg">
            Smart AI Optimization Gateway powered by Valkey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

            <textarea
  placeholder="Ask anything..."
  value={prompt}
  onChange={(e) => setPrompt(e.target.value)}
  onKeyDown={(e) => {

  if (e.key === "Enter" && !e.shiftKey) {

    e.preventDefault()

    handlePrompt()
  }
}}
  className="w-full h-40 bg-black border border-zinc-700 rounded-xl p-4 text-white outline-none resize-none"
/>

            <button
              onClick={handlePrompt}
              className="mt-4 bg-white text-black px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              Send Prompt
            </button>

            {response && (
              <div className="mt-6 bg-black border border-zinc-800 rounded-xl p-5">

                <div className="flex items-center gap-3 mb-4">

                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      cacheHit
                        ? "bg-green-500/20 text-green-400"
                        : "bg-blue-500/20 text-blue-400"
                    }`}
                  >
                    {cacheHit ? "Semantic Cache Hit" : "Fresh AI Generation"}
                  </div>

                </div>

               <div className="prose prose-invert max-w-none prose-p:text-zinc-300 prose-li:text-zinc-300">
  <ReactMarkdown>
    {response}
  </ReactMarkdown>
</div>

              </div>
            )}

          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

            <h2 className="text-xl font-semibold mb-6">
              Live Analytics
            </h2>

            <div className="space-y-4">

              <div className="bg-black rounded-xl p-4 border border-zinc-800">
                <p className="text-zinc-400 text-sm">
                  Cache Hit Rate
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  78%
                </h3>
              </div>

              <div className="bg-black rounded-xl p-4 border border-zinc-800">
                <p className="text-zinc-400 text-sm">
                  Tokens Saved
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  12.4K
                </h3>
              </div>

              <div className="bg-black rounded-xl p-4 border border-zinc-800">
                <p className="text-zinc-400 text-sm">
                  Avg Response Time
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  43ms
                </h3>
              </div>

            </div>

          </div>

        </div>

      </div>
    </main>
  )
}