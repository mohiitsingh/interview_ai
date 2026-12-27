const express = require('express');
const cookieParse = require("cookie-parser");
const cors = require('cors');

const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.json());
app.use(cookieParse());

app.get('/', (req, res) => {
    res.status(200).json({
        message: "server is healthy"
    })
})

const authRouter = require('./routes/auth.routes');
const interviewRouter = require("./routes/interview.routes");

app.use('/api/auth', authRouter);
app.use("/api/interview", interviewRouter);


module.exports = app;