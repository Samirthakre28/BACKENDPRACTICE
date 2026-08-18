// const express = require('express');
// const app = express();
// const userModel = require('./usermodel');
// const usermodel = require('./usermodel');

// app.get("/", function(req, res){
//     res.send("Hello World");
// });


// app.get('/create', async function(req, res){
//  let createdUser = await  userModel.create({
//         name:"gwen",
//         age: 25,
//         email: "gwen@example.com"
    
//     })
//     res.send(createdUser);
// });
// app.get('/update', async function(req, res){
//     let updatedUser = await userModel.findOneAndUpdate({name: "sam"}, {age: 26});
//     res.send(updatedUser);
// });
// app.get('/read', async function(req, res){
//     let readUser = await userModel.find({name: "gwen"});
//     res.send(readUser);
// });
// app.get('/delete', async function(req, res){
//     let deletedUser = await userModel.findOneAndDelete({name: "sam"});
//     res.send(deletedUser);
// });
// app.listen(5000);
const express = require('express');
const app = express();
const path = require('path');
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.get("/", function(req, res){
    res.render("index")
});
app.get("/read", function(req, res){
    res.render("read")
});





app.listen(5000);