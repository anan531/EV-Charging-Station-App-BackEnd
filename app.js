const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://ananya_2004:Anyamongo@ac-owpbjf1-shard-00-00.9qx1pdq.mongodb.net:27017,ac-owpbjf1-shard-00-01.9qx1pdq.mongodb.net:27017,ac-owpbjf1-shard-00-02.9qx1pdq.mongodb.net:27017/evdb?ssl=true&replicaSet=atlas-3dap86-shard-0&authSource=admin&appName=Cluster0").then(

    () => {

        console.log("mongodb connected")

    }

).catch(

    (error) => {

        console.log(error)

    }

)

const Veh = mongoose.model("Vehs", new mongoose.Schema(

    {

        booking_id: String,
        owner_name: String,
        email: String,
        phone: String,
        vehicle_registration_number: String,
        vehicle_brand: String,
        vehicle_model: String,
        battery_capacity: String,
        connector_type: String,
        charging_date: String,
        time_slot: String,
        estimated_units: String,
        charging_bay_number: String

    }

))


app.get("/test", (req, res) => {
    res.send("EV Backend is working");
});

app.post("/view-veh", async (req, res) => {

    const vehs = await Veh.find()

    res.json(vehs)

})

app.post("/add-veh", async (req, res) => {

    await Veh.create(req.body)

    res.json({ "Status": "Success" })

})

app.listen(3000, () => {

    console.log("Server Started")

})