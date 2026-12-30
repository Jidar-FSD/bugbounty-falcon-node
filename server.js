const express = require("express");
const app = express();
app.get("/", (q, r) => r.send("bugbounty-falcon main"));
app.listen(process.env.PORT || 3000);
