class TrafficLightSystem {
  public static readonly RED = new TrafficLightSystem("RED", 30);
  public static readonly YELLOW = new TrafficLightSystem("YELLOW", 5);
  public static readonly GREEN = new TrafficLightSystem("GREEN", 25);

  readonly color: string;
  readonly timeLimit: number;
  private constructor(lightColur: string, timelimit: number) {
    this.color = lightColur;
    this.timeLimit = timelimit;
  }

  next(): TrafficLightSystem {
    switch (this.color) {
      case TrafficLightSystem.RED.color: {
        return TrafficLightSystem.YELLOW;
      }
      case TrafficLightSystem.YELLOW.color: {
        return TrafficLightSystem.GREEN;
      }
      default:
        return TrafficLightSystem.RED;
    }
  }

  display(): void {
    console.log(`${this.color} (${this.timeLimit} sec)`);
  }
}
export const startTrafficLights = (): void => {
  let light = TrafficLightSystem.RED;
  let light2 = TrafficLightSystem.GREEN;
  let light3 = TrafficLightSystem.YELLOW;
  let light4 = TrafficLightSystem.RED;
  let time = light.timeLimit;
  let time2 = light2.timeLimit;
  let time3 = light3.timeLimit;

  setInterval(() => {
    console.log(`${light.color} (${time} sec)`);
    console.log(`${light2.color} (${time2} sec)`);
    console.log(`${light3.color} (${time3} sec)`);

    time--;
    time2--;
    time3--;

    if (time === 0) {
      light = light.next();
      time = light.timeLimit;
    }
  }, 1000);
};
