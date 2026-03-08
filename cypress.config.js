const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true,
  chromeWebSecurity: false,

  e2e: {
    baseUrl: "https://serverest.dev",
    env: {
      email: "fulano@qa.com",
      password: "teste"
    },
    setupNodeEvents(on, config) {
      // return config
    },
  },
});