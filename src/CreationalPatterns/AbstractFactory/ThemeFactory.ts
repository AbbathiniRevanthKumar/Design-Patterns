interface ThemeColor {
  apply(): void;
}
interface ThemeFont {
  render(): void;
}

class LightColor implements ThemeColor {
  apply(): void {
    console.log("Applying light color: #FFFFFF background, #000000 text");
  }
}

class LightFont implements ThemeFont {
  render(): void {
    console.log("Rendering light theme font: Arial, 14px");
  }
}

class DarkColor implements ThemeColor {
  apply(): void {
    console.log("Applying dark color: #1E1E1E background, #FFFFFF text");
  }
}

class DarkFont implements ThemeFont {
  render(): void {
    console.log("Rendering dark theme font: Consolas, 14px");
  }
}

interface ThemeFactory {
  createColor(): ThemeColor;
  createFont(): ThemeFont;
}

class LightThemeFactory implements ThemeFactory {
  createColor(): ThemeColor {
    return new LightColor();
  }
  createFont(): ThemeFont {
    return new LightFont();
  }
}

class DarkThemeFactory implements ThemeFactory {
  createColor(): ThemeColor {
    return new DarkColor();
  }
  createFont(): ThemeFont {
    return new DarkFont();
  }
}

class ThemeService {
  private color: ThemeColor;
  private font: ThemeFont;

  constructor(factory: ThemeFactory) {
    this.color = factory.createColor();
    this.font = factory.createFont();
  }

  applyTheme() {
    this.color.apply();
    this.font.render();
  }
}

export function themeMain() {
  console.log("=== Light Theme ===");
  const lightClient = new ThemeService(new DarkThemeFactory());
  lightClient.applyTheme();

  console.log();
}
