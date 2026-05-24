interface Thermometer {
  getTemperature(): number;
}

class CelsiusSensor implements Thermometer {
  getTemperature(): number {
    return 25.0;
  }
}

class FahrenheitSensor {
  readFahrenheit(): number {
    return 98.6;
  }
}

class FahrenheitSensorAdapetr implements Thermometer {
  private fahrenheitSensor: FahrenheitSensor;
  constructor(fahrenheitSensor: FahrenheitSensor) {
    this.fahrenheitSensor = fahrenheitSensor;
  }
  getTemperature(): number {
    const f = this.fahrenheitSensor.readFahrenheit();
    return ((f - 32) * 5.0) / 9.0;
  }
}

export function thermMain() {
  const celsius: Thermometer = new CelsiusSensor();
  console.log(`Celsius sensor: ${celsius.getTemperature().toFixed(1)} C`);

  // TODO: Uncomment the lines below after implementing the adapter
  const sensor = new FahrenheitSensor();
  const adapted: Thermometer = new FahrenheitSensorAdapetr(sensor);
  console.log(
    `Fahrenheit sensor (adapted): ${adapted.getTemperature().toFixed(1)} C`,
  );
}
