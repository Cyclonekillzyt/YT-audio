import { spawn } from 'child_process';

export async function downloadYouTubeVideo(url, res) { 
  try {

    res.setHeader("Content-Disposition", "attachment; filename=audio.mp3");
    res.setHeader("Content-Type", "audio/mpeg");

    const ytdlp = spawn("yt-dlp", [
      "-x", 
      "--audio-format", "mp3",
      "-o", "-", 
      url,
    ]);

     ytdlp.stdout.pipe(res);
     
     ytdlp.stderr.on("data", (data) => {
       console.error(`yt-dlp error: ${data}`);
     });

     ytdlp.on("close", (code) => {
       if (code !== 0) {
         console.error(`yt-dlp exited with code ${code}`);
       }
     });
    
  } catch (error) {
    console.error("Error downloading video:", error);
  }
}

export async function handleDownloadRequest(req, res) {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ message: "URL parameter is required" });
  }
  try {
    await downloadYouTubeVideo(url, res);
  } catch (error) {
    console.error("Error handling download request", error);
     if (!res.headersSent) {
       res.status(500).json({ message: "Internal server error" });
     }
  }
}