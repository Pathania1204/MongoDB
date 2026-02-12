db.employees.find(
    {
        department:{$in:["HR","IT"]}
    }
);

db.employees.find(
    {
        department:{$nin:["HR","IT"]}
    }
);

db.employees.updateOne(
    {email:"mike@gmail.com"},
    {$set:{department:"Admin"}}
)
//for creating the collection only not for inserting
db.createCollection("students")

//for changing the name of the collection
db.students.renameCollection("mystudents")

db.mystudents.drop()

db.dropDatabase("lpu27b")
