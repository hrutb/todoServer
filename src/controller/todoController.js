    const todos = require('../model/todoModel.js')


    async  function sendTodos(req,res){ 
        try{ 
            let Todos = await  todos.find();  
                res.status(200).json({ 
                    message:'Todo data  fetch successfully...!',
                    data:Todos
                })  
        

            } catch(err){ 
                res.status(500).json({ 
                    mesasge:"Internal server error...",
                    success:false
                })
            }
    } 



    async function sendTodoById(req,res){ 
            try{ 
                let todoId=req.params.id ;

                let todo =  await todos.findById(todoId); 
                
                if(!todo){ 
                    res.status(404).json({ 
                        success:false,   
                        message:"todo data is not found...!" ,

                    })
                }   

                res.status(200).json({ 
                        message:"Todo data of id ", 
                            data:todo
                })
                
            }  
            catch{ 
                res.status(500).json({ 
                    message:'Internal server error',
                    success:false
                    })             
            }     

    }  

    async function createTodo(req,res){ 
            try{ 
            let newTodo = await todos.create(req.body) ;
                
                res.status(201).json({ 
                        success:true, 
                        message:"new todo is created...!",
                        data:newTood   
                })

            }catch{ 
                res.status(500).json({ 
                    message:'Internal server error...!',
                    success:false
                })
            }
    }

    async function updatetodo(req,res){ 
                try{ 
                    let updateTodo = await todos.findByIdAndUpdate(req.params.id, req.params.body,{ new:true,runValidators:true}); 

                    if(!updateTodo){ 
                        res.status(404).json({ 
                            message:"todo  is not found..!",
                            success:false
                        }) 

                        res.status(200).json({ 
                            message:'Todo is updated successfully...!',
                            data: updateTodo          
                        }) 

                    }
                }catch{ 
                    res.status(500).json({ 
                            message:'Internal server error',
                            success:false
                    })
                }
    }


    async function deleteTodo(req,res){ 
            try{ 
            let removeId= req.params.id ; 
                let removeTodo = todos.findByIdAndDelete(removeId) ;
                res.status(200).json({ 
                        message:'deleted successfully...!',
                        data:todos
                }) ; 

            } catch{ 
            res.status(500).json({ 
                    message:"Internal server error...!",
                    success:false
            })
            }                
    } 






    module.exports = {sendTodos, sendTodoById, deleteTodo , updatetodo ,createTodo}