import {
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from "lucide-react";

const Controls = () => {
  return (
    <div className="flex items-center justify-between  p-4 border">
      <Repeat className="cursor-pointer" />
      <SkipBack className="cursor-pointer " />
      <Play className="cursor-pointer" />
      <SkipForward className="cursor-pointer" />
      <Shuffle className="cursor-pointer" />
    </div>
  );
};

export default Controls;
