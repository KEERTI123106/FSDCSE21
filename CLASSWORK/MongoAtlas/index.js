import {MongoClient} from "mongodb";
const url = "mongodb+srv://keerti1206_db_user:%3CjQY3PmLf4zo48cja%3E@cluster1.dpyoaw4.mongodb.net/";
const client = new MongoClient(url)
const dbname="students"
async function dbConnect(){
    try{
        await client.connect();
        console.log("connected to mongodb atlas");
    }
    catch(error){
        console.log("error while connecting to mongodb atlas", error);
    }
}
dbConnect();