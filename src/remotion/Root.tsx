import { Composition } from "remotion";
import { SGNLLaunchVideo } from "./SGNLLaunchVideo";

export const RemotionRoot = () => {
  return (
    <Composition
      id="SGNLLaunch"
      component={SGNLLaunchVideo}
      durationInFrames={1620}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
