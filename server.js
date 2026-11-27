const app = require('./app') 

const connectDB =  require('./src/database/databse'); 
;

const PORT = process.env.PORT || 3000 ; 

connectDB 

app.listen(PORT,(req,res)=>{ 
            console.log(`Server is runing on :http://localhost:${PORT}/api/todos`)
})