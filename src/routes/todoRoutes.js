const express = require('express') ;
// const {  sendTodoById, updatetodo, deleteTodo, createTodo, sendTodos } = require('../controller/todoController');

let router  =express.Router() ; 


const {sendTodos,sendTodoById,updatetodo, deleteTodo, createTodo} = require('../controller/todoController.js')  


router.get('/', sendTodos) ;
router.get('/:id',sendTodoById) ;  
router.post('/', createTodo) ;
router.delete('/:id', deleteTodo) ; 
router.patch('/:id', updatetodo) ;  



module.exports = router ; 