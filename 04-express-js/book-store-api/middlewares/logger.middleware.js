import fs from "node:fs";

const loggerFunction = (req, res, next) => {
  const logger = `\n${new Date().toISOString()} : ${req.path} : ${req.method}`;
  fs.appendFileSync("logs.txt", logger, "utf-8");

  next();
};

export { loggerFunction };
