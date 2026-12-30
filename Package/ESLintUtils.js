/* eslint-disable n/global-require -- This package is the CommonJS module, thus cannot use `import` keyword. */

module.exports = {

  setBrowserJS_Scope: require("./Utils/setBrowserJS_Scope.js"),

  setNodeJS_Scope: require("./Utils/setNodeJS_Scope.js"),

  NoRestrictedImportsRule: require("./Utils/Core/no-restricted-imports.js")

};
