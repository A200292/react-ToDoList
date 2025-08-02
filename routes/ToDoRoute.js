console.log("ToDoRoute loaded");// i added this line to ensurethat the route is loading

const express = require('express');
const router = express.Router();
const toDoController = require('../controllers/ToDoController');
router.get('/test-route', (req, res) => {
  res.json({ message: 'Test route is working!' });// once writing localhost:5000/test-route this message will appear
});
router.get('/get-todo', toDoController.getToDo);
router.post('/save-todo', toDoController.saveToDo);
router.post('/delete-todo', toDoController.deleteToDo);
router.post('/update-todo', toDoController.updateToDo);

module.exports = router;
