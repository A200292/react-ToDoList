const TODOmodel = require("../models/ToDoModel");

exports.getToDo = async (req, res) => {
  try {
    const todo = await TODOmodel.find();
    res.send(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.saveToDo = async (req, res) => {
  try {
    const text = req.body.text;
    await TODOmodel.create({ text });
    res.status(201).send("todo added successfully"); // 
  }catch (err){
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};
exports.deleteToDo = async (req, res) => {
  try {
    const { _id } = req.body;
    console.log("Deleting ID:", _id);  // <--- Add this line
    await TODOmodel.findByIdAndDelete(_id);
    res.status(200).send("deleted successfully");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

exports.updateToDo = async (req, res) => {
  try {
    const { _id, text } = req.body;
    console.log("Updating ID:", _id, "to text:", text);  // <--- Add this line
    await TODOmodel.findByIdAndUpdate(_id, { text });
    res.status(200).send("updated successfully");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};
