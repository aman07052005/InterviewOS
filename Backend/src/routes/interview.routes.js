const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middlewares/file.middleware")

const interviewRouter = express.Router()



/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description,resume pdf and job description.
 * @access private
 */
interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterViewReportController)

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId.
 * @access private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)


/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user.
 * @access private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController)


/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, resume content and job description.
 * @access private
 */
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController)



const { createEnrichController } = require('../services/progressive.service')
const enrichReport = createEnrichController({Report:require('../models/interviewReport.model'),generate:require('../services/intelligence.service').generateInterviewReport})
interviewRouter.post('/report/:interviewId/enrich', authMiddleware.authUser, enrichReport)

const adaptive = require('../services/adaptive.service').handlers({Report:require('../models/interviewReport.model'),Session:require('../models/practiceSession.model')})
interviewRouter.get('/report/:interviewId/practice',authMiddleware.authUser,adaptive.get)
interviewRouter.post('/report/:interviewId/practice/start',authMiddleware.authUser,adaptive.start)
interviewRouter.post('/report/:interviewId/practice/answer',authMiddleware.authUser,adaptive.answer)

const learning = require('../services/learning.service').handlers({Report:require('../models/interviewReport.model'),Session:require('../models/practiceSession.model')})
interviewRouter.get('/report/:interviewId/learning',authMiddleware.authUser,learning.get)
interviewRouter.patch('/report/:interviewId/learning/task',authMiddleware.authUser,learning.task)

const searchTechnicalResearch = require('../services/research.service').handler({Report:require('../models/interviewReport.model')})
interviewRouter.post('/report/:interviewId/research',authMiddleware.authUser,searchTechnicalResearch)

const recruiter = require('../services/recruiter.service').handlers({Kit:require('../models/recruiterKit.model')})
interviewRouter.get('/recruiter/kits',authMiddleware.authUser,recruiter.list)
interviewRouter.post('/recruiter/kits',authMiddleware.authUser,recruiter.save)
interviewRouter.post('/recruiter/draft',authMiddleware.authUser,recruiter.generate)
interviewRouter.put('/recruiter/kits/:kitId',authMiddleware.authUser,recruiter.save)
interviewRouter.delete('/recruiter/kits/:kitId',authMiddleware.authUser,recruiter.remove)

module.exports = interviewRouter