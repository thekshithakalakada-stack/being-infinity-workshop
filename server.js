const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("frontend"));

var users = [
    {
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 2,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
];

var nextid = 3;

function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id === id)
            return i;
    }
    return -1;
}

app.get("/api/users", function(req, res) {
    return res.status(200).json(users);
});

app.get("/api/users/randomuser",function(req,res){
    if(users.length===0)
    {
        return res.status().json({
            "message":"No users found"
        });
    }
    var randomIndex=Math.floor(Math.random()*users.length);
    //0.000*100=0 0.999*100=99.9
    return res.json(users[randomIndex]);
});

app.get("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index === -1) {
        return res.status(404).json({
            "message": "User not found with id:" + id
        });
    }
    return res.json(users[index]);
});

app.post("/api/users", function(req, res) {
    if (!req.body || !req.body.name || !req.body.gender) {
        return res.status(400).json({
            "message": "Name and gender are mandatory to create a new user"
        });
    }

    var newUser = {
        "id": nextid++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    };
    users.push(newUser);
    return res.status(201).json({
        "message": "New user is created",
        "createdUser": newUser
    });
});

app.patch("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index === -1) {
        return res.status(404).json({
            "message": "User not found with id:" + id
        });
    }

    if (req.body.name) {
        users[index].name = req.body.name;
    }
    if (req.body.gender) {
        users[index].gender = req.body.gender;
    }
    if (req.body.image) {
        users[index].image = req.body.image;
    }

    return res.status(200).json({
        "message": "User updated successfully",
        "updatedUser": users[index]
    });
});

app.delete("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if (index === -1) {
        return res.status(404).json({
            "message": "User not found with id:" + id
        });
    }

    var deletedUser = users.splice(index, 1)[0];
    return res.status(200).json({
        "message": "User deleted successfully",
        "deletedUser": deletedUser
    });
});



app.listen(port, function() {
    console.log("Server is running on: http://localhost:" + port);
});