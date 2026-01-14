import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IDataObject,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

export class ShopifyAuth implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Shopify Auth',
		name: 'shopifyAuth',
		icon: 'file:shopify.svg',
		group: ['transform'],
		version: 1,
		subtitle: 'Get Access Token',
		description: 'Authenticate with Shopify and retrieve access token for API requests',
		defaults: {
			name: 'Shopify Auth',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'shopifyOAuth2AppApiOAuth2Api',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'API Version',
				name: 'apiVersion',
				type: 'string',
				default: '2025-01',
				description: 'The Shopify API version to use (e.g., 2025-01, 2024-10). See shopify.dev/docs/api/usage/versioning for available versions.',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const apiVersion = this.getNodeParameter('apiVersion', 0) as string;

		// Get OAuth2 credentials
		const credentials = await this.getCredentials('shopifyOAuth2AppApiOAuth2Api');
		const shopSubdomain = credentials.shopSubdomain as string;
		const shopDomain = `${shopSubdomain}.myshopify.com`;

		// The OAuth2 token data is stored in oauthTokenData after successful auth
		const oauthTokenData = credentials.oauthTokenData as IDataObject | undefined;

		if (!oauthTokenData || !oauthTokenData.access_token) {
			throw new NodeOperationError(
				this.getNode(),
				'No access token found. Please connect your Shopify account by clicking "Connect my account" in the credential settings.',
			);
		}

		const accessToken = oauthTokenData.access_token as string;
		// Scopes are returned by Shopify after authorization - these are the actual granted permissions
		const grantedScopes = oauthTokenData.scope as string || '';

		// Process each input item (pass-through with token info)
		for (let i = 0; i < items.length; i++) {
			returnData.push({
				json: {
					accessToken,
					shopDomain,
					grantedScopes,
					apiVersion,
					graphqlEndpoint: `https://${shopDomain}/admin/api/${apiVersion}/graphql.json`,
					restEndpoint: `https://${shopDomain}/admin/api/${apiVersion}`,
				},
				pairedItem: { item: i },
			});
		}

		return [returnData];
	}
}
