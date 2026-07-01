const configDotenv =require('dotenv').config();
const app =require( "./app.js");

const server = () => {
    app.listen(process.env.PORT, () => {
        try {
            console.log(`Server is running on port ${process.env.PORT}`);
        } catch (error) {
            console.error("Error starting server:", error);
        }
    });
}
server();