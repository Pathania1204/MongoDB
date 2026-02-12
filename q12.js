db.employees.aggregate(
    [
        {$match:{department:"HR"}},
        {$project:{_id:0,department:0,salary:0,location:0,date:0,skills:0}},
        {$sort:{name:1}},
        {$limit:3},
        {$skip:1}
    ]
);

//to sum salary by department
db.employees.aggregate(
    [
        {
            $group:{
                _id:"$department",
                total:{$sum:"$salary"}
            }
        }
    ]
);

//to get top 2 departments by total salary in descending order(-1)
db.employees.aggregate(
    [
        {
            $group:{
                _id:"$department",
                total:{$sum:"$salary"}
            }
        },
        {$sort:{total:-1}},
        {$limit : 2}
    ]
);

//to get total, highest, lowest and average salary by department
db.employees.aggregate(
    [
        {
            $group:{
                _id:"$department",
                total:{$sum:"$salary"},
                Highest:{$max:"$salary"},
                Lowest:{$min:"$salary"},
                Avergae:{$avg:"$salary"}
            }
        }
    ]
);

//to project only name and salary fields
db.employees.aggregate(
    [
        {$project:{_id:0,name:1,salary:1}},
    ]
)

//to add a new field anuualSal which is 12 times the salary
db.employees.aggregate(
    [
        {$project:
            {
                _id:0,
                name:1,
                salary:1,
                anuualSal:{$multiply:[12,"$salary"]}
            }
        }
    ]
)
 
