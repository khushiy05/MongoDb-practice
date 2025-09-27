db.students.insertOne({
    name: "Khushi",
    age: 21,
    city: "Nagpur"
})


db.subjects.insertMany([
    {
        name: "Khushi", 
        course: "B.Tech", 
        city: "Nagpur"
    },
    {
        name: "Srushti", 
        course: "BCA", 
        city: "Nagpur"
    },
    {
        name: "Diya", 
        course: "B.Tech", 
        city: "Nagpur"
    },
])

db.subjects.find({cource: "B. Tech"});

db.subjects.findOne({ course: "B.Tech" });

db.students.deleteOne({ city: "Nagpur" });

db.subjects.deleteMany({ course: "B.Tech" })

db.subjects.insertMany([
    {
        name: "Khushi", 
        age: 20,
        course: "B.Tech", 
        city: "Nagpur"
    },
    {
        name: "Srushti", 
        age: 20,
        course: "BCA", 
        city: "Nagpur"
    },
    {
        name: "Diya", 
        course: "B.Tech", 
        city: "Nagpur"
    },
])

db.students.updateOne({ name: "Khushi" }, { $set: 
{ age: 22 }});

db.students.updateMany({ city: "Nagpur" },{ $set: 
{ city: "Pune" }});