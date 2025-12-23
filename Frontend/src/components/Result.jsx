import { useNavigate } from "react-router-dom";


const Result = ({ data }) => {
  const navigate = useNavigate();
  

  const title = data.title || "Unknown Title";
  const artist = data.channel || "Unknown Artist";
  const image =
    data.thumbnails.default.url ||
    "https://via.placeholder.com/150?text=No+Image";

  
  const handleClick = () => { 
     navigate("/download", {
       state: { data },
     });
  }

  return (
    <div className="p-2 border rounded-2xl flex  items-center gap-2 px-4 transition cursor-pointer hover:bg-base-300" onClick={handleClick}>
        <img
          src={image}
          alt={title}
          className=" object-cover rounded-full"
        />

      <div>
        <p className="font-bold">{title}</p>
        <p className="text-sm text-gray-500">{artist}</p>
      </div>
    </div>
  );
};

export default Result;
