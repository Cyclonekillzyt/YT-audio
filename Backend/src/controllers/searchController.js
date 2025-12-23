import { google } from "googleapis";

async function searchYouTube(query) {
  const youtube = google.youtube({ version: "v3", auth: process.env.YT });

  const res = await youtube.search.list({
    part: "snippet",
    q: query,
    minResults: 5,
    maxResults: 15,
    type: "video",
  });
  console.log(res.data);
  return res.data.items.map((item) => ({
    title: item.snippet.title,
    channel: item.snippet.channelTitle,
    videoId: item.id.videoId,
    thumbnails: item.snippet.thumbnails,
    url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
  }));
}

export async function handleSearchRequest(req, res) {
  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ message: "Query parameter is required" });
  }
  try {
    const results = await searchYouTube(query);
    res.json({ results });
  } catch (error) {
    console.error("Error handling search request", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
