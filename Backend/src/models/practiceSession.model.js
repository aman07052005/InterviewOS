const mongoose=require('mongoose')
const schema=new mongoose.Schema({report:{type:mongoose.Schema.Types.ObjectId,required:true},user:{type:mongoose.Schema.Types.ObjectId,required:true},mode:{type:String,enum:['technical','behavioral'],required:true},status:{type:String,enum:['active','complete'],default:'active'},question:{type:String,default:''},turns:[{_id:false,question:String,answer:String,feedback:{strength:String,improvement:String,example:String,model:String,sources:[{_id:false,id:String,skill:String,title:String,url:String,note:String}]},createdAt:Date}],version:{type:Number,default:0},lock:{type:String,default:null},lockUntil:{type:Number,default:0}},{timestamps:true})
schema.index({report:1,user:1},{unique:true})
module.exports=mongoose.model('PracticeSession',schema)
