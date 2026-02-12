//create folder mongo-replica
//create folder - usa , uk, india 
//inside mongo-replica folder

//mongod -replSet rs1 --dbpath "/Users/apple/Desktop/mongo-replica/usa" --port 27018

//new tab
//mongod -replSet rs1 --dbpath "/Users/apple/Desktop/mongo-replica/uk" --port 27019

//new tab
//mongod -replSet rs1 --dbpath "/Users/apple/Desktop/mongo-replica/india" --port 27020

//new tab
//mongosh --port 27018

rs.initiate({
    _id:"rs1",
    members:
    [
        {_id:0,host:"127.0.0.1:27018"},
        {_id:1,host:"127.0.0.1:27019"},
        {_id:2,host:"127.0.0.1:27020"}
    ]
})

rs.config()
rs.status()

//new tab
//mongosh "mongodb://127.0.0.1:27018,127.0.0.1:27019,127.0.0.1:27020/?replicaSet=rs1"
//use mydatabase
//db.user.insertOne({name:"Sumnath",age:21})
//check on each server it would be updated 

//drop primary and the one of the other would be assingned as primary 
db.shutdownServer()

//reactive dropped server it would be secondary


//for inserting 100 more users
for(let i=1;i<=100;i++){
    db.users.insertOne({name:"user"+i,age:21})
}

db.users.find()
//"it" to display 20 more
db.users.countDocuments()