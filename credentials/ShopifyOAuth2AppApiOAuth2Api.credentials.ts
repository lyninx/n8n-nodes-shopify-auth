import type {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ShopifyOAuth2AppApiOAuth2Api implements ICredentialType {
	name = 'shopifyOAuth2AppApiOAuth2Api';

	extends = ['oAuth2Api'];

	displayName = 'Shopify App OAuth2 API';

	documentationUrl = 'https://shopify.dev/docs/apps/build/authentication-authorization';

	icon = 'file:shopify.svg' as const;

	properties: INodeProperties[] = [
		{
			displayName: 'Shop Subdomain',
			name: 'shopSubdomain',
			type: 'string',
			default: '',
			placeholder: 'mystore',
			description: 'Only the subdomain without .myshopify.com (e.g., "mystore" for mystore.myshopify.com)',
			required: true,
		},
		{
			displayName: 'Grant Type',
			name: 'grantType',
			type: 'hidden',
			default: 'authorizationCode',
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: '=https://{{$self["shopSubdomain"]}}.myshopify.com/admin/oauth/authorize',
			required: true,
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: '=https://{{$self["shopSubdomain"]}}.myshopify.com/admin/oauth/access_token',
			required: true,
		},
		{
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			// Scopes are configured in Shopify Partner Dashboard, not here
			// This is just needed for the OAuth2 flow to work
			default: '',
		},
		{
			displayName: 'Access Mode',
			name: 'accessMode',
			type: 'options',
			options: [
				{
					name: 'Offline (Permanent)',
					value: 'offline',
					description: 'Token does not expire - use for background automation',
				},
				{
					name: 'Online (Per-User)',
					value: 'per-user',
					description: 'Token expires when user logs out - use for user-specific actions',
				},
			],
			default: 'offline',
			description: 'Offline tokens are permanent. Online tokens expire when the user logs out.',
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: '={{$self["accessMode"] === "per-user" ? "grant_options[]=per-user" : ""}}',
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'body',
		},
	];
}
