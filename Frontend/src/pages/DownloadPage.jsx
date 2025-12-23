import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const DownloadPage = () => {
   const { state } = useLocation();
   const navigate = useNavigate();
   const data = state?.data;
  const [isDownloading, setIsDownloading] = useState(false);

  console.log(data)
  const handleDownload = async () => {
    if (!data?.url) return;

    setIsDownloading(true);

    try {
      const response = await fetch("http://localhost:3001/api/download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: data.url }),
      });

   
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${data.title}.mp3`;
      document.body.appendChild(a);
      a.click();
      a.remove();

    } catch (err) {
      console.error("Download failed:", err);
      alert("Failed to download audio. Try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-6 p-6">
      <h2 className="text-2xl font-bold">{data?.title}</h2>
      <img
        src={data?.thumbnails.default.url}
        alt={data?.title}
        className="w-64 h-36 object-cover rounded-lg"
      />

      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {isDownloading ? "Downloading..." : "Download MP3"}
      </button>

      {isDownloading && (
        <p className="text-gray-500 mt-2">Your download is in progress...</p>
      )}
    </div>
  );
};

export default DownloadPage;
