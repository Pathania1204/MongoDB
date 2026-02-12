//create folder dbshards
//create folders conf, confr, s1, s1r, s2, s2r
//inside dbshards
//Note: These 6 folders represent servers
//Located in 6 differen locations or countries in real-time

//STEP:1 (3 diff tabs for each part)
//mongod --configsvr -replSet cf --dbpath "/Users/apple/Desktop/dbshards/conf" --port 27018
//mongod --configsvr -replSet cf --dbpath "/Users/apple/Desktop/dbshards/confr" --port 27019
//mongosh --port 27018
rs.initiate({
    _id:"cf",
    members:[
        {_id:0,host:"127.0.0.1:27018"},
        {_id:1,host:"127.0.0.1:27019"},
    ],
})
rs.config()
rs.status() //verify one should be primary and other should be secondary

//STEP:2 (Shard1) (3 diff tabs for each part)
//mongod --shardsvr -replSet s1 --dbpath "/Users/apple/Desktop/dbshards/s1" --port 27020
//mongod --shardsvr -replSet s1 --dbpath "/Users/apple/Desktop/dbshards/s1r" --port 27021
//mongosh --port 27020
rs.initiate({
    _id:"s1",
    members:[
        {_id:0,host:"127.0.0.1:27020"},
        {_id:1,host:"127.0.0.1:27021"},
    ],
})
rs.config()
rs.status() //verify one should be primary and other should be secondary

//STEP:3 (Shard2) (3 diff tabs for each part)
//mongod --shardsvr -replSet s2 --dbpath "/Users/apple/Desktop/dbshards/s2" --port 27022
//mongod --shardsvr -replSet s2 --dbpath "/Users/apple/Desktop/dbshards/s2r" --port 27023
//mongosh --port 27022
rs.initiate({
    _id:"s2",
    members:[
        {_id:0,host:"127.0.0.1:27022"},
        {_id:1,host:"127.0.0.1:27023"},
    ],
})
rs.config()
rs.status() //verify one should be primary and other should be secondary

//STEP:4 (Routing Service) (new tab)
//mongos --configdb cf/127.0.0.1:27018,127.0.0.1:27019 --port 27050

//new tab
//mongosh --port 27050
sh.addShard("s1/127.0.0.1:27020,127.0.0.1:27021")
sh.addShard("s2/127.0.0.1:27022,127.0.0.1:27023")
sh.status()
//use icici
sh.enableSharding("icici")
sh.shardCollection("icici.customers",{_id:1})
sh.getShardedDataDistribution()

// show collections
// db.customers.find()//both steps just to verify it is empty
db.customers.insertOne({_id:1,name:"customer1"})
sh.getShardedDataDistribution()//checking in which shard is it in
//to check go to each shard one by one
//if not in 1st 27020 shard move to 2nd 27022
//found in shard2 not check in its replica i.e 27023

//now in port 27050 tab run the loop to insert 10000 docs
for(let i=2;i<=10000;i++){
    db.customers.insertOne({
        _id:i,name:"customer"+i
    })
}
for (let i = 20001; i <= 30000; i++) {
  db.customers.insertOne({
    _id: i,
    name: "customer" + i
  })
}
for (let i = 30001; i <= 50000; i++) {
  db.customers.insertOne({
    _id: i,
    name: "customer" + i
  })
}
for (let i = 50001; i <= 70000; i++) {
  db.customers.insertOne({
    _id: i,
    name: "customer" + i
  })
}
for (let i = 70001; i <= 100000; i++) {
  db.customers.insertOne({
    _id: i,
    name: "customer" + i
  })
}

//use config
db.settings.updateOne({
    _id:"chunksize"
},{$set:{value:1}},{upsert: true})