const { google } = require("googleapis");

module.exports = async (auth) => {
  const yt = google.youtube({ version: "v3", auth });

  const channel = await yt.channels.list({
    part: "contentDetails",
    mine: true
  });

  const uploads =
    channel.data.items[0].contentDetails.relatedPlaylists.uploads;

  const res = await yt.playlistItems.list({
    part: "snippet",
    playlistId: uploads,
    maxResults: 1
  });

  return res.data.items[0];
};