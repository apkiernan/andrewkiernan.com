<svelte:head>
	<title>Resume | Andrew Kiernan</title>
	<meta
		name="description"
		content="Professional experience and resume of Andrew Kiernan, Staff Software Engineer with expertise in React, TypeScript, and modern web architecture."
	/>
</svelte:head>

<div class="job-block">
	<div class="job-header">
		<a class="company-name" href="https://klaviyo.com"> Klaviyo </a>
		<span>February 2024 - February 2025</span>
	</div>
	<div>
		<em>Senior Software Engineer</em>
	</div>
	<section>
		<ul class="bullet-list">
			<li>
				Implement new workflow for users to set up disclosure information for SMS campaign
				collection, increasing form publishing with privacy links by 7.1% and form publishing with
				terms of service links by 8.2%
			</li>
			<li>
				Built new touch points throughout platform to encourage users to set up SMS campaigns,
				increasing relevant metrics by 2.8% and increasing attributable value by 1%
			</li>
		</ul>
	</section>
</div>
<div class="job-block">
	<div class="job-header">
		<a class="company-name" href="https://connectrn.com"> ConnectRN </a>
		<span>January 2022 - January 2024</span>
	</div>
	<div>
		<em>Senior Frontend Engineer</em>
	</div>
	<section>
		<ul class="bullet-list">
			<li>
				Hosted weekly front-end guild meetings to discuss new technologies and establish new
				patterns/best practices to be adopted across teams
			</li>
			<li>
				Held weekly office hours for engineers to answer architecture questions and give feedback on
				current projects
			</li>
			<li>
				Architected, planned, and executed on long-term feature implementation in React-Native
				mobile app, delivering 8 months of work within 2 weeks of target deadline
			</li>
			<li>Led TypeScript adoption among all front end projects</li>
		</ul>
	</section>
</div>
<div class="job-block">
	<div class="job-header">
		<a class="company-name" href="https://swell.is"> Swell </a>
		<span>April 2021 - December 2021</span>
	</div>
	<div>
		<em>Full Stack Software Engineer</em>
	</div>
	<section>
		<ul class="bullet-list">
			<li>Built ability to pause and restart user subscriptions for e-commerce merchant stores</li>
			<li>Added enhanced notification email support for various subscription events</li>
			<li>
				Expanded reporting dashboard with subscription based metrics using MongoDb aggregation
				pipeline
			</li>
		</ul>
	</section>
</div>
<div class="job-block">
	<div class="job-header">
		<a class="company-name" href="https://salsify.com"> Salsify </a>
		<span>October 2020 - April 2021</span>
	</div>
	<div>
		<em>Software Engineer 2</em>
	</div>
	<section>
		<ul class="bullet-list">
			<li>
				Led project to build dashboard where customers can view their usage and various entitlements
				in the platform, coordinating with Design and Product Management
			</li>
		</ul>
	</section>
	<div class="job-header">
		<em>Software Engineer</em>
		<span>December 2019 - October 2020</span>
	</div>
	<section>
		<ul class="bullet-list">
			<li>Rearchitected validation of property values in the new product edit experience</li>
			<li>
				Added tree-browser style sidebar to product index page to help users navigate their product
				categories
			</li>
		</ul>
	</section>
</div>
<div class="job-block">
	<div class="job-header">
		<a class="company-name" href="https://bondlink.com"> BondLink </a>
		<span>January 2019 - December 2019</span>
	</div>
	<div>
		<em>Full Stack Software Engineer</em>
	</div>
	<section>
		<ul class="bullet-list">
			<li>
				Launched investor portal for users utilizing React, Typescript and functional programming
				with fp-ts/io-ts/fp-ts-routing
			</li>
			<li>Added and changed Scala API functionality to support new investor portal</li>
			<li>
				Led research process into front-end framework technologies and laid foundational work for
				new investor portal
			</li>
			<li>
				Built out components for style guide and use in static issuer site redesign in TypeScript
				and SCSS
			</li>
			<li>Implemented API methods to render newly redesigned static sites in Scala</li>
		</ul>
	</section>
</div>
<div class="job-block">
	<div class="job-header">
		<a class="company-name" href="https://carbonite.com"> Carbonite </a>
		<span>September 2016 - January 2019</span>
	</div>
	<section>
		<ul class="bullet-list">
			<li>
				Member of group tasked with researching technology and JavaScript framework choices for new
				Carbonite Data Protection Console (CDPC)
			</li>
			<li>Built new CDPC in React, Redux, TypeScript, RxJS</li>
			<li>Set up webpack build system with code-splitting for CDPC</li>
			<li>
				Built proof-of-concept feature flags dashboard and GraphQL server for CI/CD pipeline, using
				React, TypeScript, Apollo-GraphQL, NodeJS
			</li>
		</ul>
	</section>
</div>

<style>
	.job-header {
		display: flex;
		justify-content: space-between;
		margin-bottom: 0.5rem;
	}

	.job-block {
		margin-bottom: 2rem;
	}

	.bullet-list {
		padding-left: 1rem;
		display: grid;
		grid-row-gap: 0.5rem;
	}

	.bullet-list li {
		line-height: 1.5rem;
	}

	.company-name {
		text-decoration: none;
		cursor: pointer;
		font-size: 1.25rem;
	}
</style>
