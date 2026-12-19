class ApiError extends Error {
  constructor(
    statusCode,
    message = "something went wrong",
    error = [],
    stack = ""
  ) {
    super(message);
    this.statusCode = statusCode;
    this.data = null;
    this.errors = error

    if (stack) {
      this.stack = stack;
    }
    else {
      Error.captureStackTrace(this, this.constructor)  //here Error.captureStackTrace static prebuilt method hai and this, this.constructor as a argument pass hoga this current object ka refrence dega
    }


  }
}