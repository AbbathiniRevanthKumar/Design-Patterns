interface TextFormatter {
  format(text: string): string;
}

class UppercaseFormatter implements TextFormatter {
  format(text: string): string {
    return text.toUpperCase();
  }
}

class LowerCaseFormatter implements TextFormatter {
  format(text: string): string {
    return text.toLowerCase();
  }
}

class TitleCaseFormatter implements TextFormatter {
  format(text: string): string {
    let words: string[] = text.split(" ");
    words = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1));
    return words.join(" ");
  }
}

//conetxt
class TextEditor {
  private formatter: TextFormatter;

  constructor(formatter: TextFormatter) {
    this.formatter = formatter;
  }

  setFormatter(formatter: TextFormatter) {
    this.formatter = formatter;
  }

  publishText(text: string) {
    console.log(this.formatter.format(text));
  }
}

export const strategy_main = () => {
  const editor = new TextEditor(new UppercaseFormatter());
  editor.publishText("hello world from strategy pattern");

  editor.setFormatter(new LowerCaseFormatter());
  editor.publishText("Hello World From Strategy Pattern");

  editor.setFormatter(new TitleCaseFormatter());
  editor.publishText("hello world from strategy pattern");
};
