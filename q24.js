//login into replicaSet

//create hdfcbank database

//inserted john and mike informations
db.customers.insertMany([
  { _id: "c1", name: "John", balance: 1000 },
  { _id: "c2", name: "Mike", balance: 1000 }
])

const session = db.getMongo().startSession()

session.startTransaction()

var custCollection = session.getDatabase("hdfcbank").customers

custCollection.updateOne(
  { _id: "c1" },
  { $inc: { balance: -100 } }
)

custCollection.updateOne(
  { _id: "c2" },
  { $inc: { balance: 100 } }
)

session.commitTransaction()




db.courses.aggregate([
  {$lookup:{
    from:"modules",
    let:{ courseId :"$_id"},
    pipeline:
      [
        {$match:{$expr:{$eq:["$courseId","$$courseId"]}}}],
    as: "modules",
  }}
])

db.courses.aggregate([
  {$lookup:{
    from:"modules",
    let:{ courseId :"$_id"},
    pipeline:
      [
        {$match:{$expr:{$eq:["$courseId","$$courseId"]}}},
        {$lookup:{
          from:"lessons",
          let:{moduleId:"$_id"},
          pipeline:[
            {$match:{$expr:{$eq:["$moduleId","$$moduleId"]}}}
          ],
          as:"lessons",
        }}
      ],
    as:"modules",
  }}
])

