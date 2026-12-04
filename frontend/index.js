var users =[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curId=0;

function toggleuser()
{
    curId =(curId+1) % users.length;
    var userImage = document.getElementById("ui");
    var userName = document.getElementById("un");
    var userGender = document.getElementById("ug");
    userImage.src=users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var userImage = document.getElementById("ui");
            var userName = document.getElementById("un");
            var userGender = document.getElementById("ug");

            userImage.src=data.results[0].picture.large;
            userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
            userGender.innerHTML=data.results[0].gender;
        })
        .catch(function (err){
            console.log(err);
        })
}
function MyrandomUser(){
    fetch("/api/users/randomuser")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var userImage = document.getElementById("ui");
            var userName = document.getElementById("un");
            var userGender = document.getElementById("ug");

            userImage.src=data.image;
            userName.innerHTML=data.name;
            userGender.innerHTML=data.gender;
        })
        .catch(function (err){
            console.log(err);
        })
}