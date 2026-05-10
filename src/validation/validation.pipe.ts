import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";

// O ValidationPipe é um pipe de validação que pode ser usado para validar e transformar os dados de entrada em rotas, 
// garantindo que os dados recebidos estejam no formato esperado antes de serem processados pelos controladores ou serviços
@Injectable()
export class ValidationPipe implements PipeTransform {
    transform(value: any, metadata: ArgumentMetadata) {
        return value;
    }
}