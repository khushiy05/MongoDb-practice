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

