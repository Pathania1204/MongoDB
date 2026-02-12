db.employees.find(
    {},
    {name:1,dept:"$department"}
)

db.users.insertOne(
    {
        name:"Dip",
        age:21,
        address:{addr1:"50 Verdin Ct",city:"Columbus",state:"OH"}
    }
)

db.users.insertOne({name:"Garima",age:20})

db.users.insertOne({name:"Diyaa",age:21})

db.users.insertOne({name:"yash",age:"21",address:{addr1:"Model town",city:"Rohtak",state:"Haryana"}})

db.users.insertOne({name:"Anu",age:"20",address:{addr1:"Siliguri",city:"OH",state:"West Bengal"}})

db.users.insertOne({name:"Abira",age:"20",address:{addr1:"Nurpur",city:"UH",state:"Himachal Pradesh"}})

db.users.find({},{
    name:1,
    age:1,
    city:"$address.city",
    state:"$address.state"
})

//add skills array for each user 
//add populate java,python

db.users.updateMany(
    {},
    {$push:{skills:"java , python"}}
)

db.users.updateMany(
    {},
    {$set:{skills:["Java , Python"]}}
)

db.users.updateOne(
    {name:"Garima"},
    {$addToSet:{skills:".NET"}}
)

db.users.find(
    {},{
        _id:0,
        name:1,
        skills:1
    }
)

db.users.aggregate(
    [
        {$project:{
            _id:0,
            name:1,
            skills:1
        }},
        {$unwind:"$skills"}
    ]
)

