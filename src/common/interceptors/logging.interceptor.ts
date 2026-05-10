import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

// O interceptor é uma classe que implementa a interface NestInterceptor, 
// permitindo interceptar e modificar o fluxo de execução das requisições e respostas em um controlador ou serviço
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    // NestInterceptor define o método intercept, que é chamado para cada requisição que passa pelo interceptor
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('Antes do handler...');
    const now = Date.now();

    return next.handle().pipe(
      tap(() => console.log(`Depois... ${Date.now() - now}ms`)),
    );
  }
}