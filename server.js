import dotenv from "dotenv";
import e from "express";
import connectDb from "./config/db.js";
import route from "./routes/auth.js";
import AdminRouter from "./routes/AdminRoutes.js";
import UrlRouter from "./routes/UrlRoutes.js";

dotenv.config();

const app = e();
const port = process.env.PORT || "4000";


app.use(e.json());
app.use(AdminRouter);
app.use(route);


app.get('/', (req, res) => {
    res.json({ message: "we are live" });
});

app.get('/health', (req, res) => {
    res.status(200).json({ message: "healthy" });
});

app.use(UrlRouter);


const startServer = async () => {
    try {
        await connectDb();
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });


    }
    catch (e) {
        console.error(`{Enable to start the server ${e.message}}`);
    }
}

startServer();
