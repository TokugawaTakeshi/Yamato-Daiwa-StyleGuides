const globals = require("globals");


module.exports = function setNodeJS_Scope(globs) {

  return {

    files: globs,

    languageOptions: {
      globals: {
        ...globals.browser
      }
    }

  };

};
