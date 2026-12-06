import app from "./app.js";

const port = Number(process.env.PORT || 4000);
app.listen(port, "127.0.0.1", () => process.stdout.write(`E-Solutions project API listening on :${port}\n`));
