const Medicine = require("./models/medicineSchema.js");
const express = require("express");
require("dotenv").config();
const webpush = require("web-push");
const cron = require("node-cron");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const logRoutes = require("./routes/logRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

webpush.setVapidDetails(
   `mailto:${process.env.EMAIL}`,
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
);

app.use("/api/users", userRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/logs", logRoutes);

cron.schedule("* * * * *", async () => {
    const now = new Date();
    // Use IST or your local time specifically if needed
    const currentTime = now.getHours().toString().padStart(2, '0') + ":" + 
                        now.getMinutes().toString().padStart(2, '0');

    console.log(`Checking medicine reminders for: ${currentTime}`);
    
    try {
        // Only run if DB is connected
        const medicinesDue = await Medicine.find({ time: currentTime }).populate("userId");
        
        medicinesDue.forEach((med) => {
            const user = med.userId;
            
            if (user && user.subscription && user.subscription.endpoint) {
                const payload = JSON.stringify({
                    title: 'Medicine Time',
                    body: `Hi ${user.name}, it's time to take ${med.name} (${med.dosage})`,
                    data: {
                        userId: user._id,
                        medicineId: med._id,
                        dosageTime: med.time
                    }
                });

                webpush.sendNotification(user.subscription, payload)
                    .then(() => console.log(`Notification sent to ${user.name}`))
                    .catch(err => {
                        console.error("Push Error:", err.statusCode);
                        // Optional: if err.statusCode === 410, remove expired subscription from DB
                    });
            }
        });
    } catch (err) {
        console.error("Cron Job Error:", err);
    }
});

const Port = process.env.PORT || 8000; // Match your .env
app.listen(Port, () => {
    console.log(`Server running on port ${Port}`);
});