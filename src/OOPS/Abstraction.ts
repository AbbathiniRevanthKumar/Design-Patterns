abstract class DataExporter {
  validate(data: string[]): boolean {
    if (data.length == 0) return false;
    return true;
  }

  abstract export(data: string[]): void;
}

class CSVExporter extends DataExporter {
  export(data: string[]): void {
    if (this.validate(data)) {
      console.log(data.join(","));
    }
  }
}

class JSONExporter extends DataExporter {
  export(data: string[]): void {
    if (this.validate(data)) {
      console.log(JSON.parse(JSON.stringify(data)));
    }
  }
}

export const dataExporter = () => {
  const csv = new CSVExporter();
  csv.export(["Alice", "Bob", "Charlie"]);

  console.log();

  const json = new JSONExporter();
  json.export(["Alice", "Bob", "Charlie"]);

  console.log();

  csv.export([]); // Should fail validation
};
