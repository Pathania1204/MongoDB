db.employees.aggregate(
    [
        {},
        {},
        {}
    ]
)
//can go stage by stage in aggregate
//multiple stages we can merge together

db.employees.aggregate(
    [
        {$match:{department:"HR"}}
    ]
)

db.employees.aggregate(
    [
        {$project:{name : 1}}
    ]
)//if not id add _id:0

db.employees.aggregate(
    [
        {$project:{_id:0,name : 1}}
    ]
)

db.employees.aggregate(
    [
       {$project:{_id:0,department:0,salary:0}}
    ]
)
//same with find
db.employees.find({},{_id:0,name:0})

//for sorting based on name ascending
db.employees.aggregate(
    [
        {$sort:{name:1}}
    ]
)
 
//for skipping 1 record
db.employees.aggregate(
    [
        {$skip:1}
    ]
)

//for limiting to 3 records
db.employees.aggregate(
    [
        {$limit:3}
    ]
)