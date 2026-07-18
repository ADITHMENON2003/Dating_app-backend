const mongoose = require("mongoose");

const connectDB = async () => {

    try {

        await mongoose.connect(
            "mongodb+srv://adith:OpVMXwQbZZ4ZRYH4@cluster0.1fkir9l.mongodb.net/?appName=Cluster0"
        );

        console.log("MongoDB Connected Successfully");

    } catch (err) {

        console.log(err.message);
        process.exit(1);

    }

};

module.exports = connectDB;