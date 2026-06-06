const express = require("express");

const app = express();

app.use(express.json());

app.post("/analyze", async (req, res) => {

    const code = req.body.code;

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.AIzaSyBmA-HfWj-Q5_1CguFzZ5ffYQOpeZYkEkA}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: "Fix this Roblox Lua script:\n\n" + code
                    }]
                }]
            })
        }
    );

    const data = await response.json();

    res.json(data);
});

app.listen(process.env.PORT || 3000);
