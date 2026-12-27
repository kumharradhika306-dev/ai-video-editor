// A custom error class that carries an HTTP status code.
// Anywhere in the app you can `throw new AppError('Job not found', 404)`
// and the error handler will turn it into a proper JSON response.
export class AppError extends Error {
  constructor(message, statusCode = 500, details = undefined) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
  }
}