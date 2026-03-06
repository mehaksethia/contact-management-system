const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;
app.use(express.json());
app.use(express.static("public"));
const dataFile = path.join(__dirname,"data", "enquiries.json");
app.post("/api/enquiry", (req, res)=>{
    const newEnquiry = req.body;
    const data = JSON.parse(fs.readFileSync(dataFile));
    data.push(newEnquiry);
    fs.writeFileSync(dataFile,JSON.stringify(data, null, 2));
    res.json({message: "Enquiry submitted successfully" });
});
app.get("/api/enquiries",(req, res) =>{
    const data= JSON.parse(fs.readFileSync(dataFile));
    res.json(data);
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});