const { defineConfig } = require("cypress");

module.exports = defineConfig({
  trashAssetsBeforeRuns: false,
  e2e: {
    baseUrl: "http://127.0.0.1:5500",
    specPattern: "cypress/e2e/fluxos/**/*.cy.js",
    setupNodeEvents() {},
  },
});
