const { parseFile } = require("../services/fileService")
const { generateSummary } = require("../services/aiService")
const { sendEmail } = require("../services/emailService")

exports.handleUpload = async (req, res) => {
  try {
    console.log("Upload endpoint triggered")

    const email = req.body.email
    const filePath = req.file.path

    console.log("File path:", filePath)

    console.log("Parsing file...")
    const data = await parseFile(filePath)
    console.log("File parsed")

    console.log("Generating AI summary...")
    const summary = await generateSummary(data)
    console.log("Summary generated:", summary)

    console.log("Sending email...")
    await sendEmail(email, summary)
    console.log("Email sent")

    res.json({
      message: "Summary sent successfully",
      summary
    })

  } catch (error) {
    console.error("Error occurred:", error)
    res.status(500).json({ error: error.message })
  }
}