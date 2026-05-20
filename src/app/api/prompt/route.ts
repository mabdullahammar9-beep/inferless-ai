import redis from "@/lib/valkey"

export async function POST(req: Request) {

  try {

    const body = await req.json()

    const prompt = body.prompt

    // CHECK CACHE FIRST
    const cachedResponse = await redis.get(prompt)

    if (cachedResponse) {

      return Response.json({
        success: true,
        response: cachedResponse,
        cached: true,
      })
    }

    // GEMINI API CALL
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `
You are a concise AI assistant.

Rules:
- Keep answers clean and modern
- Use markdown formatting
- Use bullets where helpful
- Avoid giant paragraphs
- Keep responses concise
- Sound polished and professional

User Prompt:
${prompt}
`,
                },
              ],
            },
          ],
        }),
      }
    )

    const data = await response.json()

    const text =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No AI response generated."

    // STORE IN VALKEY CACHE
    await redis.set(prompt, text)

    return Response.json({
      success: true,
      response: text,
      cached: false,
    })

  } catch (error) {

    console.log(error)

    return Response.json({
      success: false,
      error: "Something went wrong",
    })
  }
}