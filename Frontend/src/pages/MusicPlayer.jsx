import Controls from "../components/Controls";
import Description from "../components/Description";
import Header from "../components/Header";
import Thumb from "../components/Thumb";

const MusicPlayer = () => {
  return (
    <div className=" flex flex-col h-full  overflow-hidden py-10 w-[60%] ">
      <Header />
      <div className="card bg-base-300 border border-amber-300 w-full h-full p-8 flex flex-col gap-4">
        <div className="card  bg-accent-content border border-amber-300 w-full h-3/4">
          <Thumb />
        </div>

        <div className="card  border w-full h-1/4 flex flex-col justify-between">
          <Description />
          <Controls />
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
