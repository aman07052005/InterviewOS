const { generateResumePdf } = require("./resume-pdf.service")

const skills = [
    ["JavaScript", ["javascript", "ecmascript"], "Explain closures and promises in JavaScript."],
    ["React", ["react", "react.js", "reactjs"], "Explain React hooks and component lifecycle."],
    ["Node.js", ["node.js", "nodejs", "node"], "How does the Node.js event loop work?"],
    ["Express.js", ["express", "express.js"], "Explain middleware in Express.js."],
    ["MongoDB", ["mongodb", "mongoose"], "Explain MongoDB documents and indexing."],
    ["Python", ["python"], "Explain lists, tuples and dictionaries in Python."],
    ["Java", ["java"], "Explain interfaces and abstract classes in Java."],
    ["SQL", ["sql", "mysql", "postgresql"], "Explain SQL joins and database normalization."],
    ["Docker", ["docker", "containerization"], "What is the difference between an image and a container?"],
    ["Git", ["git", "github"], "Explain branching and merging in Git."],
    ["REST API", ["rest", "rest api", "restful"], "Explain REST principles and HTTP methods."],
    ["DSA", ["dsa", "data structures", "algorithms"], "Explain time and space complexity."],
    ["OOP", ["oop", "oops", "object-oriented"], "Explain the four pillars of OOP."],
    ["Machine Learning", ["machine learning", "ml"], "Explain supervised and unsupervised learning."],
    ["Deep Learning", ["deep learning", "neural networks"], "Explain backpropagation in neural networks."],
    ["System Design", ["system design"], "How would you design a scalable application?"],
    ["AWS", ["aws", "amazon web services"], "Explain EC2, S3 and IAM."],
    ["TypeScript", ["typescript"], "Explain interfaces and generics in TypeScript."],
    ["HTML", ["html", "html5"], "Explain semantic HTML."],
    ["CSS", ["css", "css3"], "Explain Flexbox and CSS Grid."],
    ["Kubernetes", ["kubernetes", "k8s"], "Explain pods and deployments."],
    ["Redis", ["redis"], "Explain Redis caching and expiration."],
    ["FastAPI", ["fastapi"], "Explain request validation in FastAPI."],
    ["Django", ["django"], "Explain Django's architecture."],
    ["C++", ["c++", "cpp"], "Explain memory management in C++."]
]

function containsSkill(text, aliases) {
    return aliases.some(alias => {
        const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        const pattern = new RegExp(
            "(^|[^a-z0-9])" + escaped + "($|[^a-z0-9])",
            "i"
        )
        return pattern.test(text)
    })
}

async function generateInterviewReport({
    resume = "",
    selfDescription = "",
    jobDescription = ""
}) {
    const profile = `${resume || ""} ${selfDescription || ""}`
    const jd = jobDescription || ""

    const required = skills.filter(
        skill => containsSkill(jd, skill[1])
    )

    const matched = required.filter(
        skill => containsSkill(profile, skill[1])
    )

    const missing = required.filter(
        skill => !containsSkill(profile, skill[1])
    )

    const matchScore = required.length
        ? Math.round(matched.length / required.length * 100)
        : null

    const technicalQuestions = required.map(skill => ({
        question: skill[2],
        intention: `Evaluate knowledge of ${skill[0]}.`,
        answer: `Explain the fundamental concepts of ${skill[0]}, provide a practical example, discuss common use cases and describe relevant limitations.`
    }))

    if (!technicalQuestions.length) {
        technicalQuestions.push({
            question: "Explain a technical project you have developed.",
            intention: "Evaluate technical understanding.",
            answer: "Describe the problem, architecture, implementation, challenges and results."
        })
    }

    const behavioralQuestions = [
        {
            question: "Describe a challenging project you worked on.",
            intention: "Evaluate problem-solving ability.",
            answer: "Use the STAR method: Situation, Task, Action and Result."
        },
        {
            question: matched.length
                ? `Describe your experience with ${matched[0][0]}.`
                : "How do you approach learning a new technology?",
            intention: "Evaluate practical experience and learning ability.",
            answer: "Discuss genuine examples, challenges and what you learned."
        },
        {
            question: "How do you handle deadlines and unexpected technical problems?",
            intention: "Evaluate teamwork and time management.",
            answer: "Explain how you prioritize tasks, communicate and resolve blockers."
        }
    ]

    const skillGaps = missing.map(skill => ({
        skill: skill[0],
        severity: "medium"
    }))

    const preparationPlan = missing.map((skill, index) => ({
        day: index + 1,
        focus: skill[0],
        tasks: [
            `Study ${skill[0]} fundamentals.`,
            `Build a small practical example using ${skill[0]}.`,
            `Practice interview questions about ${skill[0]}.`
        ]
    }))

    preparationPlan.push({
        day: preparationPlan.length + 1,
        focus: "Interview Revision",
        tasks: [
            "Revise the technologies mentioned in the job description.",
            "Practice technical and behavioral questions.",
            "Prepare explanations of your projects."
        ]
    })

    return {
        title: "Rule-based interview report",
        matchScore,
        technicalQuestions,
        behavioralQuestions,
        skillGaps,
        preparationPlan
    }
}

module.exports = {
    generateInterviewReport,
    generateResumePdf
}

