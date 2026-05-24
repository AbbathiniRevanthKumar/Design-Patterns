interface WeatherObserver {
  update(station: WeatherStation): void;
}

class WeatherStation {
  private temperature: number = 0;
  private humidity: number = 0;
  private pressure: number = 0;
  private observers: WeatherObserver[] = [];

  registerObserver(observer: WeatherObserver) {
    this.observers.push(observer);
  }

  removeObserver(observer: WeatherObserver) {}

  private notifyObservers() {
    for (const observer of this.observers) {
      observer.update(this);
    }
  }

  setMeasurements(
    temperature: number,
    humidity: number,
    pressure: number,
  ): void {
    this.temperature = temperature;
    this.humidity = humidity;
    this.pressure = pressure;
    this.notifyObservers();
  }

  getTemperature(): number {
    return this.temperature;
  }
  getHumidity(): number {
    return this.humidity;
  }
  getPressure(): number {
    return this.pressure;
  }
}

class CurrentConditionsDisplay implements WeatherObserver {
  update(station: WeatherStation): void {
    // TODO: Print "Current Conditions -> Temp: X, Humidity: Y%, Pressure: Z hPa"
    console.log(
      `Current Conditions -> Temp: ${station.getTemperature()}, Humidity: ${station.getHumidity()}%, Pressure: ${station.getPressure()} hPa`,
    );
  }
}

class StatisticsDisplay implements WeatherObserver {
  private readings: number[] = [];

  update(station: WeatherStation): void {
    this.readings.push(station.getTemperature());
    const avgTemp = this.readings.reduce((sum, temp) => sum + temp, 0);
    console.log("Avg Temp : ", avgTemp / this.readings.length);
  }
}

export function observer_main() {
  const station = new WeatherStation();
  const current = new CurrentConditionsDisplay();
  const stats = new StatisticsDisplay();
  station.registerObserver(current);
  station.registerObserver(stats);
  station.setMeasurements(25.0, 65.0, 1013.0);
  station.setMeasurements(28.0, 70.0, 1012.0);
  station.setMeasurements(22.0, 90.0, 1011.0);
}
