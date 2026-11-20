Microsoft Windows [Version 10.0.26200.9974]
(c) Microsoft Corporation. All rights reserved.
# INITIALIZING MONGODB SHELL
C:\Users\DELL>mongosh
Current Mongosh Log ID: 6b001ef6e4ac5ec1ad461b9c
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.1
Using MongoDB:          9.0.4
Using Mongosh:          2.14.1
mongosh 2.14.2 is available for download: https://www.mongodb.com/try/download/shell

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-11-12T22:30:25.106+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------
# SHOW DATABASE
test> show dbs
Mydbs      72.00 KiB
admin      40.00 KiB
collegeDB  40.00 KiB
config     72.00 KiB
data       40.00 KiB
emp         8.00 KiB
employee   68.00 KiB
local      64.00 KiB
# DATABASE CREATION
test> use studentDB
switched to db studentDB
# CREATE COLLECTION INSIDE THE DATABASE
studentDB> db.createCollection("sData")
{ ok: 1 }
# SHOW COLLECTIONS
studentDB> show collections
sData
# INSERTING DATA INSIDE COLLECTION
studentDB> db.sData.insertMany([
| {name:"keerti", age:20, rollNo:624, marks:99},
| {name:"deep", age:18, rollNo:626, marks:100},
| {name:"ditya", age:17, rollNo:625, marks:100},
| {name:"jyoti", age:21, rollNo:627, marks:99},
| {name:"anu", age:19, rollNo:623, marks:100}
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b002119e4ac5ec1ad461b9d'),
    '1': ObjectId('6b002119e4ac5ec1ad461b9e'),
    '2': ObjectId('6b002119e4ac5ec1ad461b9f'),
    '3': ObjectId('6b002119e4ac5ec1ad461ba0'),
    '4': ObjectId('6b002119e4ac5ec1ad461ba1')
  }
}
# CHECKING ALL DATA
studentDB> db.sData.find()
[
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9d'),
    name: 'keerti',
    age: 20,
    rollNo: 624,
    marks: 99
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9e'),
    name: 'deep',
    age: 18,
    rollNo: 626,
    marks: 100
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9f'),
    name: 'ditya',
    age: 17,
    rollNo: 625,
    marks: 100
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461ba0'),
    name: 'jyoti',
    age: 21,
    rollNo: 627,
    marks: 99
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461ba1'),
    name: 'anu',
    age: 19,
    rollNo: 623,
    marks: 100
  }
]
# FINDING DATA WITH AGE GREATER THAN 20
studentDB> db.sData.find({age: {$gt:20}})
[
  {
    _id: ObjectId('6b002119e4ac5ec1ad461ba0'),
    name: 'jyoti',
    age: 21,
    rollNo: 627,
    marks: 99
  }
]
# UPDATING DATA
studentDB> db.sData.updateOne(
| {rollNo: 624},
| {$set: {age:23}}
| )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentDB> db.sData.find()
[
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9d'),
    name: 'keerti',
    age: 23,
    rollNo: 624,
    marks: 99
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9e'),
    name: 'deep',
    age: 18,
    rollNo: 626,
    marks: 100
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9f'),
    name: 'ditya',
    age: 17,
    rollNo: 625,
    marks: 100
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461ba0'),
    name: 'jyoti',
    age: 21,
    rollNo: 627,
    marks: 99
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461ba1'),
    name: 'anu',
    age: 19,
    rollNo: 623,
    marks: 100
  }
]
# DELETING DATA
studentDB> db.sData.deleteOne({name:"jyoti"})
{ acknowledged: true, deletedCount: 1 }
studentDB> db.sData.find()
[
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9d'),
    name: 'keerti',
    age: 23,
    rollNo: 624,
    marks: 99
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9e'),
    name: 'deep',
    age: 18,
    rollNo: 626,
    marks: 100
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461b9f'),
    name: 'ditya',
    age: 17,
    rollNo: 625,
    marks: 100
  },
  {
    _id: ObjectId('6b002119e4ac5ec1ad461ba1'),
    name: 'anu',
    age: 19,
    rollNo: 623,
    marks: 100
  }
]