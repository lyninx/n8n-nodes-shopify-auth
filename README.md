# n8n-nodes-shopify-auth

This is an n8n community node. It lets you authenticate with a Shopify app installed on a store, and use that access token in your n8n workflows.

Since Shopify has deprecated Custom Apps and Private Apps, this node enables you to generate a convenient long-lived access token for use with Shopify's REST or GraphQL APIs for your store.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

- [Installation](#installation)
- [Operations](#operations)
- [Credentials](#credentials)  <!-- delete if no auth needed -->
- [Compatibility](#compatibility)
- [Usage](#usage)  <!-- delete if not using this section -->
- [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

- Get Access Token

## Credentials

1. You need to have access to a Shopify store, log in to [Shopify's Dev Dashboard](https://dev.shopify.com/dashboard/), and create an App.

2. When setting up the Shopify app, select the scopes that you need for your use case and provide a redirect URL that points to your n8n instance. Example: `https://<your_n8n_host>/rest/oauth2-credential/callback`

3. Create the app and save the `Client ID` and `Client Secret` for the next step. You can manually install the app on your store if you'd like.

4. After [installing the shopify-auth node](#installation), you will need to provide it with the following credentials:
  - OAuth Redirect URL (the same one you provided to the app)
  - Client ID
  - Client Secret
  - Scope (the scopes you will be requesting if you haven't already installed the app on your store)
  - Allowed HTTP Request Domains
  - Shop Subdomain (without .myshopify.com)
  - Access Mode

## Compatibility

Tested on n8n `2.3.2`. Feel free to submit an issue if you run in to problems with compatbility.

## Usage

1. Add the "Shopify Auth" node to your workflow
2. Set up your Shopify App and provide the necessary [credentials](#credentials)
3. Choose the API version you want to use
4. When the node is run you will be provided with the following data:
```json
[
  {
    "accessToken": "shpat_********************************",
    "shopDomain": "mystore.myshopify.com",
    "scope": "read_orders,read_products",
    "apiVersion": "2026-01",
    "graphqlEndpoint": "https://mystore.myshopify.com/admin/api/2026-01/graphql.json",
    "restEndpoint": "https://mystore.myshopify.com/admin/api/2026-01"
  }
]
```

## Resources

* [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)


