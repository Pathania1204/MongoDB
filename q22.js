db.employees.find({
    name:"John Smith"
})

db.employees.find({
    name:{$regex:"John"}
})

db.employees.find({
    name:{$regex:"john",$options:"i"}//it makes it case insenstive
})

db.employees.find({
    name:{$regex:"^M"}// ^ starting with M
})
db.employees.find({
    name:{$regex:"^M",$options:"i"}//case insenstive
})

db.employees.find({
    name:{$regex:"h$",$options:"i"}// "h$"" ending with h
})