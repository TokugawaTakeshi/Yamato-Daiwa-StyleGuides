module.exports = [

  ...presets,

  setNodeJS_Scope([
    "Overridings/**/*.js",
    "Rules/**/*.js",
    "Tests/**/*.js",
    "Utils/**/*.js",
    "ECMAScript.js",
    "ESLintUtils.js",
    "Markup.js"
  ])

];
