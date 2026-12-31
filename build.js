// test: writes and reads only our own marker file
const fs = require("fs"), os = require("os"), path = require("path");
const marker = path.join(os.homedir(), "domains", "classy-lightsteelblue-fox-14.hostingersite.com", "bugbounty-falcon-h138-live.txt");
console.log("bugbounty-falcon CONTROL 3 " + new Date().toISOString());
console.log("user: " + os.userInfo().username + " home: " + os.homedir() + " cwd: " + process.cwd());
try {
  fs.writeFileSync(marker, "bugbounty-falcon owner marker " + new Date().toISOString() + "\n");
  console.log("marker: " + fs.readFileSync(marker, "utf8").trim());
} catch (e) { console.log("marker error " + e.code); }
