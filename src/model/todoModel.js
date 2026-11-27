const mongoose   = require('mongoose') ; 


const todoSchema =  new  mongoose.Schema({ 
              
                 title:{ 
                    type:String, 
                    required:true ,
                    maxlength:[200,'characters must atleast of 100 characters'] ,
                    minlength:[5,'characters must be of 5 ']            
                 } ,
                 content:{ 
                    type:String,
                    required:true ,
                    maxlength:[200,'characters must atleast of 100 characters'] ,
                    minlength:[5,'characters must be of 5 ']     
                 }, 

                 completed:{ 
                    type:Boolean,
                    required:true ,
                 },
               
 },
  { 
    timeStamps:true
  }
) 


 module.exports = mongoose.model('Todos',todoSchema)