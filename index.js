const fs = require("node:fs");
const readableStream = fs.createReadStream("./big.txt");
readableStream.on("data", (chunk) => {
  console.log(chunk.toString());
});
//////////////////////////////////////////////////////////////////////////////////////
const fs = require("node:fs");
const readableStream = fs.createReadStream("./source.txt");
const writableStream = fs.createWriteStream("./dest.txt");
readableStream.on("data", (chunk) => {
  writableStream.write(chunk);
});
readableStream.on("end", () => {
  console.log("Copy completed.");
});
//////////////////////////////////////////////////////////////////////////////////////
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

pipeline(
  fs.createReadStream("./data.txt"),
  zlib.createGzip(),
  fs.createWriteStream("./data.txt.gz"),
  (err) => {
    if (err) {
      console.error("Pipeline failed", err);
    } else {
      console.log("File compressed successfully");
    }
  }
);
/////////////////////////////////////////////////////////////////////////////////
const http = require("node:http");
const port = 3000;
const fs = require("node:fs");
const server = http.createServer((req, res) => {
  if (method === "POST" && url === "/user") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const { name, email } = JSON.parse(body);
      if (!name || !email) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Name and email are required" }));
        return;
      }
      const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));
      const emailExists = users.find((user) => user.email === email);
      if (emailExists) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Email already exists" }));
        return;
      }
      const newUser = { id: Date.now(), name, email };
      users.push(newUser);
      fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(newUser));
    });
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Not Found" }));
  }
});
server.listen(port, () => {
  console.log("Server is listening on port 3000");
});
/////////////////////////////////////////////////////////////////////////////////
const http = require("http");
const fs = require("fs");
const port = 3000;
const server = http.createServer((req, res) => {
  if (req.method === "PUT" && req.url.startsWith("/user/")) {
    const id = parseInt(req.url.split("/")[2]);
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const { name, age, email } = JSON.parse(body);

      const users = JSON.parse(fs.readFileSync("users2.json", "utf8"));
      const userIndex = users.findIndex((user) => user.id === id);

      if (userIndex === -1) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "User not found" }));
      }

      if (name) users[userIndex].name = name;
      if (age) users[userIndex].age = age;
      if (email) users[userIndex].email = email;

      fs.writeFileSync("users2.json", JSON.stringify(users, null, 2));

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "User updated successfully",
          user: users[userIndex],
        })
      );
    });
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(port, () => {
  console.log("Server running on port 3000");
});
// ///////////////////////////////////////////////////////////////////////////////
const http = require("http");
const fs = require("fs");
const port = 3000;
const server = http.createServer((req, res) => {
  if (req.method === "DELETE" && req.url.startsWith("/user/")) {
    const id = parseInt(req.url.split("/")[2]);

    const users = JSON.parse(fs.readFileSync("users3.json", "utf8"));
    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "User not found" }));
    }

    const deletedUser = users.splice(userIndex, 1);

    fs.writeFileSync("users3.json", JSON.stringify(users, null, 2));

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "User deleted successfully",
        user: deletedUser[0],
      })
    );
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(port, () => {
  console.log("Server running on port 3000");
});
/////////////////////////////////////////////////////////////////////////////////
const http = require("http");
const fs = require("fs");
const port = 3000;
const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/user") {
    const users = JSON.parse(fs.readFileSync("users4.json", "utf8"));

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(port, () => {
  console.log("Server running on port 3000");
});
/////////////////////////////////////////////////////////////////////////////////
const http = require("http");
const fs = require("fs");
const port = 3000;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url.startsWith("/user/")) {
    const id = parseInt(req.url.split("/")[2]);

    const users = JSON.parse(fs.readFileSync("users5.json.json", "utf8"));
    const user = users.find((user) => user.id === id);

    if (!user) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "User not found" }));
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(user));
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(port, () => {
  console.log("Server running on port 3000");
});
/////////////////////////////////////////////////////////////////////////////////