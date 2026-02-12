//user management
//use admin
db.createUser({
    user:"admin",
    pwd:"admin",
    roles:[{role:"root",db:"admin"}],
})

//use lpu26b
db.createUser({
    user:"user1",
    pwd:"user1",
    roles:[{role:"read",db:"lpu26b"}],
})
//exit then check

db.createUser({
    user:"user2",
    pwd:"user2",
    roles:[{role:"read",db:"lpu26b"}],
})

//login as admin
//use lpu26b
db.getUsers()
db.dropUser("user2")

//connection string
 //mongosh "mongodb://user1:user1@localhost:27017/lpu26b"