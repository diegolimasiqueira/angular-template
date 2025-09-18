import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { LoggingService } from '../services/logging.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const loggingService = inject(LoggingService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ocorreu um erro inesperado';

      switch (error.status) {
        case 400:
          errorMessage = 'Dados inválidos enviados';
          break;
        case 401:
          errorMessage = 'Não autorizado. Faça login novamente';
          // Aqui você pode redirecionar para login
          break;
        case 403:
          errorMessage = 'Acesso negado';
          break;
        case 404:
          errorMessage = 'Recurso não encontrado';
          break;
        case 500:
          errorMessage = 'Erro interno do servidor';
          break;
        case 0:
          errorMessage = 'Erro de conectividade. Verifique sua conexão';
          break;
        default:
          errorMessage = `Erro ${error.status}: ${error.message}`;
      }

      loggingService.error(`HTTP Error: ${errorMessage}`, error);

      return throwError(() => ({
        status: error.status,
        message: errorMessage,
        originalError: error,
      }));
    })
  );
};
