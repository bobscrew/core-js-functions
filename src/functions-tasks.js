/* *********************************************************************************************
 *                                                                                             *
 * Please read the following tutorial before implementing tasks:                                *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions                     *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function   *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments       *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures                            *
 *                                                                                             *
 ********************************************************************************************* */

function getCurrentFunctionName() {
  return getCurrentFunctionName.name;
}

function getFunctionBody(func) {
  return func ? func.toString() : '';
}

function getArgumentsCount(funcs) {
  return funcs.map((func) => func.length);
}

function getPowerFunction(exponent) {
  return (x) => x ** exponent;
}

function getPolynom(...coefficients) {
  if (coefficients.length === 0) return null;
  return (x) =>
    coefficients.reduce(
      (acc, coef, i) => acc + coef * x ** (coefficients.length - 1 - i),
      0
    );
}

function memoize(func) {
  let cached = false;
  let result;
  return () => {
    if (!cached) {
      result = func();
      cached = true;
    }
    return result;
  };
}

function retry(func, attempts) {
  return () => {
    let lastError;
    for (let i = 0; i < attempts; i += 1) {
      try {
        return func();
      } catch (e) {
        lastError = e;
      }
    }
    throw lastError;
  };
}

function logger(func, logFunc) {
  return (...args) => {
    const argsStr = args.map((arg) => JSON.stringify(arg)).join(',');
    logFunc(`${func.name}(${argsStr}) starts`);
    const result = func(...args);
    logFunc(`${func.name}(${argsStr}) ends`);
    return result;
  };
}

function partialUsingArguments(fn, ...args) {
  return (...rest) => fn(...args, ...rest);
}

function getIdGeneratorFunction(startFrom) {
  let current = startFrom;
  return () => {
    const value = current;
    current += 1;
    return value;
  };
}

module.exports = {
  getCurrentFunctionName,
  getFunctionBody,
  getArgumentsCount,
  getPowerFunction,
  getPolynom,
  memoize,
  retry,
  logger,
  partialUsingArguments,
  getIdGeneratorFunction,
};
