import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger('GlobalException');

    catch(exception: unknown, host: ArgumentsHost): void {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message: string | string[] = 'An unexpected server error occurred';
        let errorType = 'Internal Server Error';

        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const res = exception.getResponse();

            if (typeof res === 'object') {
                const responseBody = res as any;
                message = responseBody.message || exception.message;
                errorType = responseBody.error || errorType;
            } else {
                message = res;
            }
        } else if (exception instanceof Error) {
            message = exception.message;
            // Internal errors are logged for observability
            this.logger.error(`Unhandled Error: ${exception.message}`, exception.stack);
        }

        // Handle class-validator aggregate messages
        const formattedMessage = Array.isArray(message) ? message.join(', ') : message;

        response.status(status).json({
            statusCode: status,
            error: errorType,
            message: formattedMessage,
            timestamp: new Date().toISOString(),
        });
    }
}
