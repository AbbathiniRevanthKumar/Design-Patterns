//can generate a doscument in multiple format PDF,HTML,CSV...

interface DocumentExpoter {
  getHeader(): string;
  formatRow(data: string[]): string;
  getFooter(): string;
  getFileExtension(): string;
}

class PDFDocument implements DocumentExpoter {
  getHeader(): string {
    return "------PDF DOCUMENT START-----------";
  }

  formatRow(data: string[]): string {
    return "| " + data.join(" | ") + " |";
  }

  getFooter(): string {
    return "------PDF DOCUMENT END-----------";
  }

  getFileExtension(): string {
    return ".pdf";
  }
}

class HtmlDocument implements DocumentExpoter {
  getHeader(): string {
    return "<html><body><table>";
  }

  formatRow(data: string[]): string {
    const cells = data.map((cell) => `<td>${cell}</td>`).join("");
    return `<tr>${cells}</tr>`;
  }

  getFooter(): string {
    return "</table></body></html>";
  }

  getFileExtension(): string {
    return ".html";
  }
}

abstract class ExportCreator {
  abstract createDocument(): DocumentExpoter;

  export(data: string[][]): void {
    const doc = this.createDocument();
    console.log(`Exporting to ${doc.getFileExtension()} format...`);

    const header = doc.getHeader();
    if (header) console.log(header);

    for (const row of data) {
      console.log(doc.formatRow(row));
    }

    const footer = doc.getFooter();
    if (footer) console.log(footer);

    console.log("Export complete.\n");
  }
}

class HTMLExportCreator extends ExportCreator {
  createDocument(): DocumentExpoter {
    return new HtmlDocument();
  }
}

class PDFExportCreator extends ExportCreator {
  createDocument(): DocumentExpoter {
    return new PDFDocument();
  }
}

function main(): void {
  const reportData: string[][] = [
    ["Name", "Department", "Salary"],
    ["Alice", "Engineering", "120000"],
    ["Bob", "Marketing", "95000"],
    ["Charlie", "Design", "105000"],
  ];

  let expoter:ExportCreator = new PDFExportCreator();
  expoter.export(reportData);

  expoter = new HTMLExportCreator();
  expoter.export(reportData);
}

export default main;