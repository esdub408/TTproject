import express from 'express'
const port=3000;

const app = express();

app.get("/", (req, res) => {
	res.send("Express is running");
});

app.listen(port);
console.log(`Express is running on port ${port}`);
