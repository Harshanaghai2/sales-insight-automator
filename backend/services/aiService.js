const axios = require("axios")

const API_KEY = process.env.GEMINI_API_KEY

async function callGemini(model, prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/${model}:generateContent?key=${API_KEY}`

  const response = await axios.post(
    url,
    {
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ]
    },
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  )

  return response.data.candidates[0].content.parts[0].text
}

exports.generateSummary = async (data) => {

  const prompt = `
You are a professional sales analyst.

Analyze the following sales dataset and generate a short business summary.

Focus on:
- Total revenue
- Top products
- Regional performance
- Any unusual trends

Sales Data:
${JSON.stringify(data, null, 2)}
`

  const models = [
    "models/gemini-2.5-flash",
    "models/gemini-2.0-flash"
  ]

  for (const model of models) {

    try {

      console.log("Trying model:", model)

      const result = await callGemini(model, prompt)

      console.log("AI summary generated successfully")

      return result

    } catch (error) {

      const status = error.response?.status

      console.log(`Model ${model} failed:`, status)

      if (status !== 503) {
        throw error
      }

      console.log("Retrying with next model...")
    }
  }

  throw new Error("All AI models failed due to high demand")
}