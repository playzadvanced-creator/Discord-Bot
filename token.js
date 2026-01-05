const fs = require("fs");
const readline = require("readline");
const { google } = require("googleapis");

const SCOPES = ["https://www.googleapis.com/auth/youtube"];
const creds = JSON.parse(fs.readFileSync("client_secret.json"));

const auth = new google.auth.OAuth2(
  creds.installed.client_id,
  creds.installed.client_secret,
  creds.installed.redirect_uris[0]
);

const url = auth.generateAuthUrl({
  access_type: "offline",
  scope: SCOPES
});

console.log("\nAuthorize this app:\n", url);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("\nPaste code here: ", (code) => {
  auth.getToken(code, (err, token) => {
    if (err) throw err;
    fs.writeFileSync("token.json", JSON.stringify(token, null, 2));
    console.log("✅ token.json created");
    rl.close();
  });
});