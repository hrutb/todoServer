




const connectDB  =  require('./src/database/databse') ; 

const express= require('express') ; 
const cors = require('cors')  ; 

const todoRoutes = require('./src/routes/todoRoutes'); 



const app = express() ; 

app.use(express.json()) ;
app.use(cors({ 
          origin:"*"
      }))
 

app.use('/api/todos',todoRoutes) ; 


app.use((req,res)=>{ 
         res.status(404).json({ 
             message:"todo route is not found",
             success:false
         })
})

module.exports = app ; 

