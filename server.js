import e from "express";
import { HOST, PORT } from "./src/config/constants.conf.js";
import router from "./src/routes/index.js";

const app = e();

app.use(e.json());
app.use(e.urlencoded());

app.get('/', (req, res) => {
    res.send(
        `<h1>Server work correctly</h1>`
    );
});

app.use('/api', router)

app.listen(PORT, HOST, (req, res) => {
    console.log(`Server connected successfully: http://${HOST}:${PORT}!`)
})