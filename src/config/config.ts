
export default () => ({
  keycloak: {
    url: process.env.KEYCLOAK_URL,
    realm: process.env.KEYCLOAK_REALM,
    clientId: process.env.KEYCLOAK_CLIENT_ID,
  },
  database: {
    connectionString: process.env.MONGO_URL,
  },
});
