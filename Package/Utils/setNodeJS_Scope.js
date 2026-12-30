const globals = require("globals");
const nodePlugin = require("eslint-plugin-n");
const nodeJS_Rules = require("./../Rules/NodeJS_Rules");


module.exports = function setNodeJS_Scope(globs) {

  return {

    files: globs,

    languageOptions: {
      globals: {
        ...globals.node,
        BufferEncoding: "readonly",
        NodeJS: "readonly"
      }
    },


    plugins: {
      n: nodePlugin
    },

    rules: {
      ...nodeJS_Rules
    }

  };

};
