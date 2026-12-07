import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.DEV ? "http://localhost:3000" : "",
    withCredentials: true,
})


/**
 * @description Service to generate interview report based on user self description, resume and job description.
 */
export const generateInterviewReport = async ({ jobDescription, selfDescription, resumeFile }) => {

    const formData = new FormData()
    formData.append("jobDescription", jobDescription)
    formData.append("selfDescription", selfDescription)
    if (resumeFile) formData.append("resume", resumeFile)

    const response = await api.post("/api/interview/", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })

    return response.data

}


/**
 * @description Service to get interview report by interviewId.
 */
export const getInterviewReportById = async (interviewId) => {
    const response = await api.get(`/api/interview/report/${interviewId}`)

    return response.data
}


/**
 * @description Service to get all interview reports of logged in user.
 */
export const getAllInterviewReports = async () => {
    const response = await api.get("/api/interview/")

    return response.data
}


/**
 * @description Service to generate resume pdf based on user self description, resume content and job description.
 */
export const generateResumePdf = async ({ interviewReportId }) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, null, {
        responseType: "blob"
    })

    return response.data
}


export const enrichInterviewPlan = async (id) => (await api.post('/api/interview/report/'+encodeURIComponent(id)+'/enrich')).data

export const getAdaptiveSession = async id => (await api.get('/api/interview/report/'+encodeURIComponent(id)+'/practice')).data
export const startAdaptiveSession = async (id,mode) => (await api.post('/api/interview/report/'+encodeURIComponent(id)+'/practice/start',{mode})).data
export const submitAdaptiveAnswer = async (id,data) => (await api.post('/api/interview/report/'+encodeURIComponent(id)+'/practice/answer',data,{timeout:80000})).data

export const getLearningIntelligence=async id=>(await api.get('/api/interview/report/'+encodeURIComponent(id)+'/learning')).data
export const updateLearningTask=async(id,data)=>(await api.patch('/api/interview/report/'+encodeURIComponent(id)+'/learning/task',data)).data

export const searchResearch=async(id,query)=>(await api.post('/api/interview/report/'+encodeURIComponent(id)+'/research',{query},{timeout:20000})).data

export const listRecruiterKits=async()=>(await api.get('/api/interview/recruiter/kits')).data
export const saveRecruiterKit=async(kit)=>{const { _id,title,description,mode,minutes,questions }=kit;const data={title,description,mode,minutes,questions};return (_id?await api.put('/api/interview/recruiter/kits/'+encodeURIComponent(_id),data):await api.post('/api/interview/recruiter/kits',data)).data}
export const deleteRecruiterKit=async(id)=>(await api.delete('/api/interview/recruiter/kits/'+encodeURIComponent(id))).data
export const draftRecruiterKit=async({title,description,mode,minutes})=>(await api.post('/api/interview/recruiter/draft',{title,description,mode,minutes},{timeout:95000})).data
