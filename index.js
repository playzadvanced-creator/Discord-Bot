const cron = require("node-cron");
const fs = require("fs");
const { google } = require("googleapis");

const authFn = require("./auth");
const getVideo = require("./youtube");
const generate = require("./generator");

cron.schedule("*/5 * * * *", async () => {
  try {
    const auth = await authFn();
    const yt = google.youtube({ version: "v3", auth });

    const video = await getVideo(auth);
    const videoId = video.snippet.resourceId.videoId;
    const title = video.snippet.title;

    const last = fs.existsSync("lastVideo.json")
      ? JSON.parse(fs.readFileSync("lastVideo.json")).id
      : null;

    if (videoId === last) return;

    const data = generate(title);

    await yt.videos.update({
      part: "snippet",
      requestBody: {
        id: videoId,
        snippet: {
          title,
          description: data.description,
          categoryId: "10"
        }
      }
    });

    fs.writeFileSync("lastVideo.json", JSON.stringify({ id: videoId }));
    console.log("✅ Description generated for:", title);
  } catch (e) {
    console.error("❌", e.message);
  }
});