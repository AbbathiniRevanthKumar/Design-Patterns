type Log = {
  message: string;
  level: string;
  timestamp: number;
};

enum LogLevel {
  INFO = "INFO",
  WARN = "WARN",
  DEBUG = "DEBUG",
  ERROR = "ERROR",
}

const priorites = {
  [LogLevel.DEBUG]: 1,
  [LogLevel.INFO]: 2,
  [LogLevel.WARN]: 3,
  [LogLevel.ERROR]: 4,
};
class Logger {
  private logs: Log[] = [];
  private level: LogLevel = LogLevel.INFO;
//   private static instance: Logger;

//   private constructor() {}

//   static getInstance(): Logger {
//     if (!Logger.instance) {
//       Logger.instance = new Logger();
//     }
//     return Logger.instance;
//   }

  private log(message: string, level: LogLevel) {
    if (priorites[level] < priorites[this.level]) return;
    const log: Log = {
      message: message,
      level: level,
      timestamp: Date.now(),
    };
    this.logs.push(log);
    console.log(`[${level}] ${message}`);
  }

  info(message: string) {
    this.log(message, LogLevel.INFO);
  }

  warn(message: string) {
    this.log(message, LogLevel.WARN);
  }
  error(message: string) {
    this.log(message, LogLevel.ERROR);
  }
  debug(message: string) {
    this.log(message, LogLevel.DEBUG);
  }

  setLevel(level: LogLevel) {
    this.level = level;
  }

}

export const loggerModule = new Logger();

export const logger=()=>{
    const logger1 = loggerModule;
    const logger2 = loggerModule;

    console.log(logger1==logger2);
    
    logger1.info("hello");
    logger2.warn("warn hello");
    logger1.error("error hello");
    logger1.debug("debug hello");

    logger1.setLevel(LogLevel.DEBUG);
    logger1.debug("debug hello check");
    logger2.warn("warn hello hello");
}
