import { Composition } from "remotion";
import { SGNLLaunchVideo } from "./SGNLLaunchVideo.jsx";

export const RemotionRoot = () => {
  return (
    <Composition
      id="SGNLLaunch"
      component={SGNLLaunchVideo}
      durationInFrames={1260}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
