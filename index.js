const express = require("express"); 
const jwt = require("jsonwebtoken"); 

const app = express(); 
app.use(express.json()); 

const notes = []; //in memory database 
const users = [{
    username: "ojeswi", 
    password: "121212"
}]; 

app.post("/signup", function(req, res){
    const username = req.body.username; 
    const password = req.body.password; 
    const userExists = users.find(user => user.username === username); 
    if(userExists){
        return res.status(403).json({
            message: "user with this username already exists."
        })
    }
    users.push({
        username: username, 
        password: password
    })

    res.json({
        message: "you have signed up!"
    })
})

app.post("/signin", function(req, res){
    const username = req.body.username; 
    const password =  req.body.password; 

    const userExists = users.find(user => user.username === username && user.password === password); 
    if(!userExists){
        res.status(403).json({
            message: "incorrect credentials"
        })
        return; 
    }

    //jwt json web tokens = a token which provides them power on their machine 
    const token = jwt.sign({
        username: username 
    }, "ojeswi")
    res.json({
        token: token 
    })
})

//post create a note is not authenticated 
app.post("/notes", function(req, res){
    //chek if they have sent thee right header. 
    //extract who this user is from the header 
    const token = req.headers.token; 
    if(!token){
        res.status(403).send({
            message:"you are not logged in!"
        }); 
        return; 
    }

    const decoded = jwt.verify(token, "ojeswi"); 
    const username = decoded.username; 

    if(!username){
        res.status(403).json({
            message: "malformed token"
        })
        return; 
    }

    const note =  req.body.note; 
    notes.push({
        note: note, 
        username: username
    }); 

    res.json({
        message: "done!"
    })
})

app.get("/notes", function(req, res){

    const token = req.headers.token; 
    if(!token){
        res.status(403).send({
            message:"you are not logged in!"
        }); 
        return; 
    }

    const decoded = jwt.verify(token, "ojeswi"); 
    const username = decoded.username; 

    if(!username){
        res.status(403).json({
            message: "malformed token"
        })
        return; 
    }

    const userNotes = notes.filter(note => note.username === username); 

    res.json({
        notes: userNotes
    })
})

app.get("/", function(req, res) { //frontends end point 
    res.sendFile("/home/ojeswi/bootcamp-1/week-9/frontend/indx.html");
}); 

app.get("/signup", function(req, res) { //frontends end point 
    res.sendFile("/home/ojeswi/bootcamp-1/week-9/frontend/signup.html");
}); 

app.get("/signin", function(req, res) { //frontends end point 
    res.sendFile("/home/ojeswi/bootcamp-1/week-9/frontend/signin.html");
}); 

app.listen(3000); 