
const mongoose = require('mongoose');

async function connectDB(){ 
    try{ 
       await mongoose.connect('mongodb+srv://hrutwikbaraskar_db_user:yflMHBIMl9Dj4R74@cluster0.zor0khv.mongodb.net/')      
         console.log('mongodb is connected...!')
     }catch(err){ 
           
        console.log('Error connecting to the mongo Database',err) ;
         process.exit(1);
    }
} 

module.exports  = connectDB() ; 