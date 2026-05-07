// const mongoose = require('mongoose');

// const Connectdb = async () => {
//     try {
//         await mongoose.connect('mongodb://localhost:27017/Jobseekingplatform');
//         console.log('Connected to MongoDB');
//     } catch (error) {
//         console.log('DB Connection Error:', error);
//     }
// }

// module.exports = Connectdb;
const mongoose = require('mongoose');

const Connectdb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.log('DB Connection Error:', error);
        process.exit(1); // optional but better
    }
}

module.exports = Connectdb;