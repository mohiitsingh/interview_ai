require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');
const generateInterviewReport = require('./src/services/ai.service');

const jobDescription = 'Responsiblilites is to have experience of 3 to 5 years in MEAN Stack development, have good knowledge of angular, node.js, express.js, mongodb and sql databases. Can able to communicate better and good understanding and well mannered and able to work independently';
const resume = '3 years of experience in building and maintaing enterprise web application using angular, typescript, node.js, express.js and worked with sql databases. worked on two major project from it release one from requirement gathering to production deployment using automated ci/cd pipelines using jenkins';

app.listen(3000,() => {
    console.log('server is running on port 3000');
    connectDB();
    generateInterviewReport({resume, jobDescription});
})