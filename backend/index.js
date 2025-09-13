const express = require("express")
const cors = require("cors")
const nodemailer = require("nodemailer");
const mongoose = require("mongoose")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://prasanna:893909@cluster0.h8jsvzj.mongodb.net/passkey?retryWrites=true&w=majority&appName=Cluster0")
    .then(function () { 
        console.log("Connection succesfully") })
    .catch(function () {
        console.log("Conection failed")
    })
const credential = mongoose.model("credential", {}, "bulkmail")

app.post("/sendmail", function (req, res) {

    var msg = req.body.msg
    var emailList = req.body.emailList

    credential.find().then(function (data) {
        // Create a test account or replace with real credentials.
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: data[0].toJSON().user,
                pass: data[0].toJSON().pass,
            },
        });

        new Promise(async function (resolve, reject) {
            try {
                for (var i = 0; i < emailList.length; i++) {
                    await transporter.sendMail({
                        from: "prasannasasikumar3110@gmail.com",
                        to: emailList[i],
                        subject: "A message from Bulk MAil app",
                        text: msg
                    }
                    )
                    console.log("Email sent to: " + emailList[i])
                }
                resolve("Success")
            }
            catch (error) {
                reject("Failed")
            }
        }).then(function () {
            res.send(true)
        }).catch(function () {
            res.send(false)
        })

    }).catch(function (error) {
        console.log(error)
    })
})
const PORT=5000
app.listen(PORT, function () {
    console.log(`Server running on ${PORT}`)
})