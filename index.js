const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const { v4 : uuidv4 } = require("uuid");
const methodOverride = require("method-override");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended : true, limit: "10mb"}));
app.use(express.json({limit: "10mb"}));
app.use(methodOverride("_method"));
 

app.listen(port,(req,res) => {
    console.log("App is listening on Port : 3000");
});

let posts = [
    {
        username : "Robin ☺️",
        title    : "Mongo DB you should know",
        img      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR4lvLVgn3D6XpEIgqRE5Cpo0_JQp172Y5iQ&s",
        content  : "I am a Mongo DB developer , i am working in amazon!!",
        id       : uuidv4(),
    },
    {
        username : "Adam 😎",
        title    : "Express the Backbone of Backend",
        img      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnAWlYzuDH98sPxZ7kZ3J6Gg9DVxnj7myKKg&s",
        content  : "Express is the backbone of mern stack",
        id       : uuidv4(),
    },
    {
        username : "Martin 👀",
        title    : "All you should about REACT",
        img      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9-nbabzALNlDPDlC0Kx6z_RLGGly8n2NAMQ&s",
        content  : "I am a React developer , i am working in meta!!",
        id       : uuidv4(),
    }
]

app.get("/posts",(req,res) => {
 res.render("index.ejs",{posts});
});

app.get("/posts/new",(req,res) => {
    res.render("new.ejs");
});


app.get("/posts/update/:id",(req,res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("update.ejs",{post});
});

app.get("/posts/:id",(req,res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs",{post});
});

app.post("/posts/new",(req,res) => {
    let id = uuidv4();
    let {username,title,img,content} = req.body;
    let post = {
        username : username,
        title    : title,
        img      :`${img}`,
        id       : id,
        content  : content,
    };
    posts.push(post);
    res.redirect("/posts");
});

app.patch("/posts/update/:id",(req,res) => {
    let {id} = req.params;
    let {title,content,img} = req.body;
    let post = posts.find((p) => id === p.id);
    post.title = title;
    post.content = content;
    post.img = img;
    res.redirect("/posts");
});

app.delete("/posts/delete/:id",(req,res) => {
   let {id} = req.params;
   let index = posts.indexOf((p) => id === p.id);
   posts.splice(index,1);
   res.redirect("/posts");
})

