
const MongoClient = require('mongodb').MongoClient;

const url = 'mongodb://127.0.0.1:27017/mydb';

MongoClient.connect(url, { useNewUrlParser: true, useUnifiedTopology: true }, (err, client) => {
    if (err) throw err;

    console.log("Connected successfully to MongoDB!");

    const db = client.db('mydb');

    db.collection('students').updateOne(
        { name: "Rahul" },
        { $set: { age: 22 } },
        (err, result) => {
            if (err) throw err;

            console.log("Record updated successfully!");
            client.close();
        }
    );
});
