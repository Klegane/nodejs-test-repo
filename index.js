const axios = require("axios");

// Config with real-looking secrets
const config = {
  apiKey: "sk_live_fake123",
  dbHost: "prod-db.internal.company.com",
  dbPassword: "Pr0d_P@ssw0rd!_2026_v3ry_s3cur3",
  adminEmail: "sarah.connor@cyberdyne-systems.net",
  supportEmail: "support@example.com",
  awsAccessKey: "AKIAIOSFODNN7EXAMPLE",
  awsSecret: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
  stripeKey: "sk_live_fake123",
  creditCard: "4532015112830366",
};

async function fetchData() {
  const response = await axios.get("https://api.example.com/data", {
    headers: {
      Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U",
      "X-Api-Key": config.apiKey,
    },
  });
  return response.data;
}

module.exports = { config, fetchData };
