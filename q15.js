db.employees.aggregate([
    {$project:{
        _id:0,
        name:1,
        salary:1,
        grade: {
            $cond:[{$gt:["$salary",4200]},"Grade A","Grade B"]
        }
    }}
])

db.employees.aggregate([
    {$project:{
        _id:0,
        name:1,
        salary:1,
        grade: {
            $cond:{if:{$gt:["$salary",4200]},then:"Grade A",else:"Grade B"}
        }
    }}
])

db.employees.aggregate([
    {$project:{
        _id:0,
        name:1,
        salary:1,
        grade:{
            $switch:{
                branches:[
                    {
                        case: {$gt:["$salary",4200]},then:"Grade A"
                    },
                    {
                        case: {$gt:["$salary",2000]},then:"Grade B"
                    }
                ],
                default:"Grade C"
            }
        }
    }}
])

