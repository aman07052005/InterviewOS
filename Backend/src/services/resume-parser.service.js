const { PDFParse } = require("pdf-parse")
const mammoth = require("mammoth")
const path = require("path")

async function parseResume(file) {
    if (!file) return { text: "" }

    const ext = path.extname(file.originalname).toLowerCase()
    let text

    if (ext === ".pdf") {
        const parser = new PDFParse({
            data: Uint8Array.from(file.buffer)
        })

        try {
            const result = await parser.getText()
            text = result.text
        } finally {
            await parser.destroy()
        }
    } else if (ext === ".docx") {
        const result = await mammoth.extractRawText({
            buffer: file.buffer
        })

        text = result.value
    } else {
        throw new Error("Only PDF and DOCX files are supported.")
    }

    text = (text || "").trim()

    if (!text) {
        throw new Error("No readable text found.")
    }

    if (text.length > 50000) {
        throw new Error("Resume text is too long.")
    }

    return { text }
}

module.exports = { parseResume }
