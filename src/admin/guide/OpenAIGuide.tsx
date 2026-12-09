/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import { CopyField } from '../shared/CopyField';
import { GuideSteps } from '../shared/GuideSteps';
import type { GuideStep } from '../shared/GuideSteps';

interface OpenAIImages {
	pluginMenu: string;
	pluginForm: string;
	signIn: string;
	consent: string;
}

function getSteps( mcpUrl: string, images: OpenAIImages ): GuideStep[] {
	return [
		{
			content: (
				<>
					{ __( 'Go to', 'publishio' ) }{ ' ' }
					<a
						href="https://chatgpt.com/plugins"
						target="_blank"
						rel="noreferrer"
						className="text-blue-600 underline hover:text-blue-800"
					>
						ChatGPT › Plugins
					</a>{ ' ' }
					{ __( 'and click on "Add"', 'publishio' ) }
				</>
			),
		},
		{
			content: __( 'Choose "Add custom MCP server"', 'publishio' ),
			image: images.pluginMenu,
			note: (
				<details>
					<summary className="cursor-pointer hover:text-gray-700">
						{ __(
							'On a Business, Enterprise or Edu workspace?',
							'publishio'
						) }
					</summary>
					<p className="mt-2 mb-0">
						{ __(
							'Only workspace owners and admins can add custom MCP servers. On Enterprise and Edu, admins can let other members do it too. Ask one of them to add Publishio.',
							'publishio'
						) }
					</p>
				</details>
			),
		},
		{
			content: __( 'In the "Name" field, use', 'publishio' ),
			extra: (
				<div className="mt-3">
					<CopyField
						label={ __( 'Plugin name', 'publishio' ) }
						value="Publishio — rtCamp"
					/>
				</div>
			),
		},
		{
			content: __(
				'Paste this MCP Server URL in the "Server URL" field. Leave "Authentication" on "OAuth".',
				'publishio'
			),
			extra: (
				<div className="mt-3">
					<CopyField
						label={ __( 'MCP Server URL', 'publishio' ) }
						value={ mcpUrl }
					/>
				</div>
			),
		},
		{
			content: __(
				'Tick "I understand and want to continue" and click on "Create as a plugin"',
				'publishio'
			),
			image: images.pluginForm,
		},
		{
			content: __(
				'In the dialog that opens, click on "Continue to Publishio"',
				'publishio'
			),
			image: images.signIn,
		},
		{
			content: __(
				'ChatGPT will redirect you to your website for authorization. Log in if asked, check the details and click on "Allow Access"',
				'publishio'
			),
			image: images.consent,
			note: __(
				'Closed that page by mistake? Go to ChatGPT › Settings › Plugins, open Publishio and click on "Connect".',
				'publishio'
			),
		},
		{
			content: __(
				'You are all set! You can now use ChatGPT to generate content for your WordPress site.',
				'publishio'
			),
		},
	];
}

export function OpenAIGuide() {
	const mcpUrl = window.publishioAdmin?.mcpServerUrl ?? '';
	const images = window.publishioAdmin?.guideImages.openai ?? {
		pluginMenu: '',
		pluginForm: '',
		signIn: '',
		consent: '',
	};
	const steps = getSteps( mcpUrl, images );

	return (
		<div className="box-border p-4 md:p-6 my-6 md:my-10 max-w-2xl mx-auto w-full">
			<GuideSteps steps={ steps } />
		</div>
	);
}
