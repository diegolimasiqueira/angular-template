import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

@Injectable({
  providedIn: 'root',
})
export class LoggingService {
  private readonly minLogLevel: LogLevel = environment.production ? LogLevel.WARN : LogLevel.DEBUG;

  debug(message: string, ...args: unknown[]): void {
    this.log(LogLevel.DEBUG, message, args);
  }

  info(message: string, ...args: unknown[]): void {
    this.log(LogLevel.INFO, message, args);
  }

  warn(message: string, ...args: unknown[]): void {
    this.log(LogLevel.WARN, message, args);
  }

  error(message: string, error?: Error, ...args: unknown[]): void {
    this.log(LogLevel.ERROR, message, args);

    if (error) {
      console.error('Stack trace:', error.stack);
    }

    // Aqui você pode integrar com serviços de monitoramento como Sentry
    if (environment.features.enableErrorReporting) {
      this.reportError(message, error);
    }
  }

  private log(level: LogLevel, message: string, args: unknown[]): void {
    if (level < this.minLogLevel) {
      return;
    }

    const timestamp = new Date().toISOString();
    const levelName = LogLevel[level];
    const logMessage = `[${timestamp}] ${levelName}: ${message}`;

    switch (level) {
      case LogLevel.DEBUG:
        console.debug(logMessage, ...args);
        break;
      case LogLevel.INFO:
        console.info(logMessage, ...args);
        break;
      case LogLevel.WARN:
        console.warn(logMessage, ...args);
        break;
      case LogLevel.ERROR:
        console.error(logMessage, ...args);
        break;
    }
  }

  private reportError(message: string, error?: Error): void {
    // Integração com serviços de monitoramento
    console.error('Error reported:', message, error);
  }
}
