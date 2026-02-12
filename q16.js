// adding orders examples
db.orders.insertOne({
    empId : ObjectId('698184fdd94db0dc831d1ec8'),
    product : "laptop",
    orderValue : 50000
})

db.orders.insertOne({
       empId : ObjectId('698184fdd94db0dc831d1ec8'),
       product : "mouse",
       orderValue : 2000
})

db.orders.insertOne({
    empId : ObjectId('698184fdd94db0dc831d1ec9'),
    product : "desktop",
    orderValue : 25000
})

db.orders.insertOne({
    empId : ObjectId('698184fdd94db0dc831d1eca'),
    product : "Ipad",
    orderValue : 80000
})

db.orders.insertOne({
    empId : ObjectId('698184fdd94db0dc831d1eca'),
    product : "Pencil",
    orderValue : 14000
})

db.orders.insertOne({
    empId : ObjectId('698184fdd94db0dc831d1ecb'),
    product : "CPU",
    orderValue : 32000
}) //till here

db.orders.aggregate([
    {$project:
        {_id:0,empId:1,orderValue:1}
    }
])

db.orders.aggregate([
    {$lookup:{
        from:"employees",
        localField:"empId",
        foreignField:"_id",
        as:"users"
    }}
])

db.employees.aggregate([
    {$lookup:{
        from:"orders",
        localField:"_id",
        foreignField:"empId",
        as:"orders"
    }}
])

db.employees.aggregate([
    {$lookup:{
        from:"orders",
        localField:"_id",
        foreignField:"empId",
        as:"orders"
    }},
    {
        $unwind:"$orders"
    },
    {$project:{
        name:1,
        orders:1
    }}
])

db.employees.aggregate([
    {$lookup:{
        from:"orders",
        localField:"_id",
        foreignField:"empId",
        as:"orders"
    }},
    {
        $unwind:"$orders"
    },
    {$project:{
        _id:0,
        name:1,
        product:"$orders.product",
        orderValue:"$orders.orderValue"
    }}
])
//another way for joining
db.employees.aggregate([
    {$lookup:{
        from:"orders",
        let:{uid:"$_id"},
        pipeline:[{
            $match:{
                $expr:{$eq:["$empId","$$uid"]}
            }
        }],
        as:"orders"
    }},
    {$unwind:"$orders"},
    {$project:{
        name:1,
        product:"$orders.product",
        ordervalue:"$orders.orderValue"
    }}
])

db.employees.aggregate([
    {$lookup:{
        from:"orders",
        let:{uid:"$_id"},
        pipeline:[{
            $match:{
                $expr:{$eq:["$empId","$$uid"]}
            }
        },
        {
            $project:{
                _id:0,
                empId:1,
                product:1,
                orderValue:1
            }
        }
    ],
        as:"orders"
    }},
    {$unwind:"$orders"}
])

db.empDetails.insertOne({
    id_2: ObjectId('698184fdd94db0dc831d1ecb'),
    city: "",
    state: "West Bengal"
})

db.employees([
    {$lookup:{
        from:"orders",
        localField:"_id",
        foreignField:"empId",
        as:"orders"
    }},
    {$lookup:{
        from:"empDetails",
        localField:"_id",
        foreignField:"empId",
        as:"Empdetails"
    }}
])
