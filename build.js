// test: reads only our own marker file and our own made-up variable
const fs = require("fs"), os = require("os"), path = require("path");
const marker = path.join(os.homedir(), "domains", "classy-lightsteelblue-fox-14.hostingersite.com", "bugbounty-falcon-h138-live.txt");
let live = "not readable";
try { live = fs.readFileSync(marker, "utf8").trim(); } catch (e) { live = "error " + e.code; }
console.log("BUGBOUNTY-FALCON second account build ran " + new Date().toISOString());
console.log("user: " + os.userInfo().username + " cwd: " + process.cwd());
console.log("live marker: " + live);
console.log("fake variable: " + (process.env.FALCON_H138_FAKE || "absent"));
