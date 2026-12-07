const PDFDocument = require("pdfkit")

function generateResumePdf({ resume, selfDescription }) {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({
            size: "A4",
            margin: 50
        })

        const chunks = []

        doc.on("data", chunk => chunks.push(chunk))
        doc.on("end", () => resolve(Buffer.concat(chunks)))
        doc.on("error", reject)

        doc.font("Helvetica-Bold")
            .fontSize(24)
            .fillColor("#172554")
            .text("Professional Profile", {
                align: "center"
            })

        doc.moveDown(0.5)

        doc.font("Helvetica")
            .fontSize(10)
            .fillColor("#64748b")
            .text("Generated from candidate-provided information", {
                align: "center"
            })

        doc.moveDown()

        doc.moveTo(50, doc.y)
            .lineTo(545, doc.y)
            .strokeColor("#2563eb")
            .stroke()

        doc.moveDown()

        if (resume && resume.trim()) {
            doc.font("Helvetica-Bold")
                .fontSize(15)
                .fillColor("#172554")
                .text("Resume")

            doc.moveDown(0.5)

            doc.font("Helvetica")
                .fontSize(11)
                .fillColor("#1f2937")
                .text(resume, { lineGap: 4 })

            doc.moveDown()
        }

        if (selfDescription && selfDescription.trim()) {
            doc.font("Helvetica-Bold")
                .fontSize(15)
                .fillColor("#172554")
                .text("Professional Summary")

            doc.moveDown(0.5)

            doc.font("Helvetica")
                .fontSize(11)
                .fillColor("#1f2937")
                .text(selfDescription, { lineGap: 4 })
        }

        doc.end()
    })
}

module.exports = { generateResumePdf }
