import morgan from "morgan";

// Custom Morgan format to match the required output format:
// [METHOD] /endpoint - Execution time: Xms
export const requestLogger = morgan((tokens, req, res) => {
  const method = tokens.method(req, res);
  const url = tokens.url(req, res);
  const responseTime = tokens["response-time"](req, res);

  return `[${method}] ${url} - Execution time: ${responseTime}ms`;
});
