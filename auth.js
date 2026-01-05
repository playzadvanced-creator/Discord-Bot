const fs = require("fs");
const { google } = require("googleapis");

const TOKEN_PATH = "token.json";

module.exports = async () => {
  const creds = JSON.parse(fs.readFileSync("client_secret.json"));

  const auth = new google.auth.OAuth2(
    creds.installed.client_id,
    creds.installed.client_secret,
    creds.installed.redirect_uris[0]
  );

  if (!fs.existsSync(TOKEN_PATH)) {
    throw new Error("token.json not found. Run token.js first.");
  }

  auth.setCredentials(JSON.parse(fs.readFileSync(TOKEN_PATH)));
  return auth;
};