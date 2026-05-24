class SmartLightsSystem {
  on(): void {
    console.log("Turned on Lights");
  }

  off(): void {
    console.log("Turned off Lights");
  }
}

class ThermostatSystem {
  private mode: string = "";

  setTemperature(degrees: number): void {
    console.log(
      `Thermostat: Mode set to ${this.mode} Mode. Temperature set to ${degrees}C.`,
    );
  }

  setMode(mode: string) {
    this.mode = mode;
  }
}

class ArmSystem {
  arm(): void {
    console.log(`Security: System armed.`);
  }

  disarm(): void {
    console.log(`Security: System disarmed.`);
  }
}

class SmartHomeSystemFacade {
  private lightsSystem: SmartLightsSystem;
  private thermostatSystem: ThermostatSystem;
  private armSystem: ArmSystem;

  constructor(
    lights: SmartLightsSystem,
    thermostat: ThermostatSystem,
    arm: ArmSystem,
  ) {
    this.lightsSystem = lights;
    this.thermostatSystem = thermostat;
    this.armSystem = arm;
  }

  leaveHome(): void {
    this.lightsSystem.off();
    this.thermostatSystem.setMode("eco");
    this.thermostatSystem.setTemperature(18);
    this.armSystem.arm();
  }

  arriveHome(): void {
    this.lightsSystem.on();
    this.thermostatSystem.setMode("comfort");
    this.thermostatSystem.setTemperature(22);
    this.armSystem.disarm();
  }
}

export function homeMain() {
  const lights = new SmartLightsSystem();
  const thermostat = new ThermostatSystem();
  const security = new ArmSystem();

  const home = new SmartHomeSystemFacade(lights, thermostat, security);
  home.leaveHome();
  console.log();
  home.arriveHome();
}
