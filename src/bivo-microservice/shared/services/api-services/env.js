export const ENV = {
  BASE_URL: `https://devapi.bivotech.co`, // `http://bivo-devapi.theglidetech.com/`  `https://qaapi.glidecash.com`
  IMAGE_URL: `https://storage.googleapis.com/uw-image`,
  POLICY_BASE_URL: `https://bivo-dev.bivotech.co`,
  WEBSOCKET_Chat_URL: id => `wss://devapi.bivotech.co/cable/${id}`,
  tenantIdentifier: 'glidecash',
  GOOGLE_MAPS_API_KEY_WEB: 'AIzaSyA1MG4XzkYibSQAmldINoaeL-21JIr1mj8',
  GOOGLE_MAPS_API_KEY_ANDROID: 'AIzaSyA1MG4XzkYibSQAmldINoaeL-21JIr1mj8',
  GOOGLE_MAPS_API_KEY_IOS: 'AIzaSyA1MG4XzkYibSQAmldINoaeL-21JIr1mj8',
  STAGE: 'QA',
  ARGYLE_SENDBOX: true,
  ACCOUNT_TYPE: 'FULL',//BROKERAGE , PAYMENT , FULL
  IS_ADD_ACCOUNT_VISIBLE: false
};

// export const ENV = {
//   BASE_URL: `https://bivo.bivocash.com`,
//   IMAGE_URL: `https://storage.googleapis.com/uw-image`,
//   POLICY_BASE_URL:`https://www.bivocash.com`,
//   WEBSOCKET_Chat_URL: id => `wss://glide.bivocash.com/cable${id}`,
//   tenantIdentifier: 'bivocash',
//   GOOGLE_MAPS_API_KEY_WEB: 'AIzaSyBPq7jWc46zVtlbEyfdbzqHdY4YdyYLQxg',
//   GOOGLE_MAPS_API_KEY_ANDROID: 'AIzaSyDmYUeE0A3CSYhjpRRBjAhc5iMDg_XkJ2s',
//   GOOGLE_MAPS_API_KEY_IOS: 'AIzaSyBIAcx8DApnDtW_vEgF0AgsIyCC2K7T7to',
//   STAGE: 'Production',
//   ACCOUNT_TYPE:'FULL',//BROKERAGE , PAYMENT , FULL
//   IS_ADD_ACCOUNT_VISIBLE: false
//   //,
//   // plaid_client_id: '5e2d0081a5e7f00012254449',
//   // plaid_secret_key: 'd3feafe4fe61a66214a5ae7bafb1ac',
//   // plaid_sandbox_url: 'https://development.plaid.com/link/token/create'
// };
