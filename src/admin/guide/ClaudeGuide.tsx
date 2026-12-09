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

interface ClaudeImages {
	connectorMenu: string;
	connectorForm: string;
	consent: string;
}

function getSteps( mcpUrl: string, images: ClaudeImages ): GuideStep[] {
	return [
		{
			content: (
				<>
					{ __( 'Go to', 'publishio' ) }{ ' ' }
					<a
						href="https://claude.ai/plugins"
						target="_blank"
						rel="noreferrer"
						className="text-blue-600 underline hover:text-blue-800"
					>
						Claude › Plugins
					</a>{ ' ' }
					{ __( 'and click on "Add"', 'publishio' ) }
				</>
			),
		},
		{
			content: __( 'Choose "Add custom connector"', 'publishio' ),
			image: images.connectorMenu,
			note: (
				<details>
					<summary className="cursor-pointer hover:text-gray-700">
						{ __(
							'Greyed out? Your organization’s owner has to add it.',
							'publishio'
						) }
					</summary>
					<ol className="list-decimal mt-2 mb-0 ml-0 pl-5">
						<li className="mb-1">
							{ __( 'An owner adds it in', 'publishio' ) }{ ' ' }
							<a
								href="https://claude.ai/admin-settings/connectors"
								target="_blank"
								rel="noreferrer"
								className="text-blue-600 underline hover:text-blue-800"
							>
								Organization settings › Connectors
							</a>{ ' ' }
							{ __(
								'(Add › Custom › Web) with the URL and name below.',
								'publishio'
							) }
						</li>
						<li className="mb-0">
							{ __(
								'Then find Publishio in Claude › Plugins › Your plugins and click on "Connect".',
								'publishio'
							) }
						</li>
					</ol>
					<p className="mt-2 mb-0">
						{ __(
							'On Enterprise plans, roles that can manage Libraries can add it too.',
							'publishio'
						) }
					</p>
				</details>
			),
		},
		{
			content: __( 'Copy this MCP Server URL', 'publishio' ),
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
				'Paste it in the "Server URL" field and click on "Continue"',
				'publishio'
			),
		},
		{
			content: __(
				'In the "Name" field, use the name below. Leave "Sign-in method" and "OAuth client" as they are.',
				'publishio'
			),
			image: images.connectorForm,
			extra: (
				<div className="mt-3">
					<CopyField
						label={ __( 'Connector name', 'publishio' ) }
						value="Publishio — rtCamp"
					/>
				</div>
			),
		},
		{
			content: __( 'Click on "Add"', 'publishio' ),
		},
		{
			content: __(
				'Claude will redirect you to your website for authorization. Log in if asked, check the details and click on "Allow Access"',
				'publishio'
			),
			image: images.consent,
			note: __(
				'Closed that page by mistake? Go to Claude › Plugins › Your plugins, find Publishio under "Not active" and click on "Connect".',
				'publishio'
			),
		},
		{
			content: __(
				'You are all set! You can now use Claude to generate content for your WordPress site.',
				'publishio'
			),
		},
	];
}

export function ClaudeGuide() {
	const mcpUrl = window.publishioAdmin?.mcpServerUrl ?? '';
	const images = window.publishioAdmin?.guideImages.claude ?? {
		connectorMenu: '',
		connectorForm: '',
		consent: '',
	};
	const steps = getSteps( mcpUrl, images );

	return (
		<div className="box-border p-4 md:p-6 my-6 md:my-10 max-w-2xl mx-auto w-full">
			<GuideSteps steps={ steps } />
		</div>
	);
}
