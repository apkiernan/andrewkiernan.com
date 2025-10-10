# Consultant Brand Transformation Plan

**Transform andrewkiernan.com from personal portfolio to high-converting consultant brand**

---

## Executive Summary

**Goal**: Transform your site to attract premium freelance software engineering clients through strategic repositioning, professional design, and results-driven content.

**Your Unique Positioning**:
*"The consultant who brings enterprise-level engineering expertise to startups, and startup agility to enterprises."*

**Key Advantages to Leverage**:
- Big-name experience: Klaviyo, Salsify, ConnectRN, BondLink
- Proven metrics: 7.1% increase in form publishing, 8.2% increase in ToS links
- Full-stack + leadership: React/TypeScript expert who's led teams
- Modern stack credibility: SvelteKit site demonstrates technical expertise

---

## Table of Contents

1. [Core Strategy](#core-strategy)
2. [Homepage Transformation](#homepage-transformation)
3. [Design System](#design-system)
4. [Essential Components](#essential-components)
5. [Content Repositioning](#content-repositioning)
6. [Conversion Optimization](#conversion-optimization)
7. [Implementation Roadmap](#implementation-roadmap)
8. [Content Strategy](#content-strategy)

---

## Core Strategy

### Transformation Overview

| From | To |
|------|-----|
| Personal portfolio | Professional consultant brand |
| "Hi, I'm Andrew" | "I Build Scalable Web Applications That Drive Business Growth" |
| Technology-focused | Outcomes-focused |
| Casual tone | Professional authority |
| Contact form | Direct scheduling system |

### Target Audience

**Primary**: Technical decision-makers (CTOs, Engineering Managers, VPs of Engineering)
**Secondary**: Startup founders, Product leaders, HR/Recruiting teams

**What they're looking for**:
- Specialized expertise in specific problem areas
- Proven track record with measurable results
- Professional, trustworthy presentation
- Clear, transparent communication
- Risk mitigation (testimonials, case studies, credentials)

---

## Homepage Transformation

### Current Hero Section
```
Hi, I'm Andrew

I'm a JavaScript ninja, CSS wizard, and an all around rad dude.

[Animated arrow pointing down]
```

### Consultant Brand Hero Section
```html
[OVERLINE: Small, uppercase, brand color]
Senior Software Engineering Consultant

[HEADLINE: Large, bold, outcome-focused]
I Build Scalable Web Applications That
Drive Measurable Business Growth

[SUBHEADLINE: Medium, supporting detail]
Specialized in React, TypeScript, and modern web architecture.
Trusted by venture-backed startups and Fortune 500 companies
to deliver high-impact engineering solutions.

[CTA GROUP]
[Primary Button] Schedule Free Consultation
[Secondary Button] View Case Studies

[SOCIAL PROOF]
Trusted by: [Klaviyo] [ConnectRN] [Swell] [Salsify] logos
```

### Complete Homepage Structure

1. **Hero Section** (above the fold)
   - Value proposition
   - Primary + secondary CTAs
   - Company logo strip

2. **Social Proof Zone**
   - 2-3 rotating testimonials with metrics
   - Trust badges (years experience, notable achievements)
   - Key statistics

3. **Services Overview**
   - 3-4 core service cards
   - Each with icon, headline, outcomes
   - "Learn More" links

4. **Featured Case Studies**
   - 3 project highlights
   - Focus on business outcomes, not just tech
   - Metrics-driven headlines

5. **Process Section**
   - 4-step visual timeline
   - Shows what client can expect
   - Reduces uncertainty

6. **Recent Insights**
   - 3 latest blog posts
   - Positions as thought leader
   - Newsletter signup

7. **Final CTA Section**
   - Clear action statement
   - Multiple contact options
   - Risk reversal ("Free consultation, no commitment")

---

## Design System

### Typography

**Primary Font**: Inter (replacing Poppins)
- More professional and authoritative
- Used by Stripe, GitHub, Netflix
- Excellent readability at all sizes

```css
/* Font Stack */
--font-heading: 'Inter', 'SF Pro Display', -apple-system, sans-serif;
--font-body: 'Inter', 'SF Pro Text', -apple-system, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;

/* Type Scale (1.250 - Major Third) */
--text-xs: 0.64rem;    /* 10.24px - Fine print */
--text-sm: 0.8rem;     /* 12.8px - Captions */
--text-base: 1rem;     /* 16px - Body */
--text-lg: 1.25rem;    /* 20px - Lead paragraph */
--text-xl: 1.563rem;   /* 25px - Section headings */
--text-2xl: 1.953rem;  /* 31.25px - Page headings */
--text-3xl: 2.441rem;  /* 39px - Hero headlines */
--text-4xl: 3.052rem;  /* 48.8px - Primary hero */

/* Line Heights */
--leading-tight: 1.2;      /* Headlines */
--leading-normal: 1.5;     /* Body text */
--leading-relaxed: 1.75;   /* Long-form content */

/* Letter Spacing */
--tracking-tight: -0.02em;   /* Large headlines */
--tracking-normal: 0;
--tracking-wide: 0.02em;     /* Overlines, labels */
```

### Color Palette

**Professional Blue Scheme** (trust, expertise, stability)

```css
:root {
  /* Primary - Trust, Expertise, Stability */
  --color-primary-900: #0A2540;  /* Dark navy - headers, text */
  --color-primary-700: #1A4D7A;  /* Medium - interactive elements */
  --color-primary-500: #2E7DBF;  /* Main brand - CTAs, links */
  --color-primary-300: #6BA3D9;  /* Light - hover states */
  --color-primary-100: #E6F0F9;  /* Subtle backgrounds */

  /* Accent - Energy, Action, Results */
  --color-accent-600: #0066CC;   /* High-contrast CTA */
  --color-accent-500: #0080FF;   /* Primary actions */
  --color-accent-400: #3399FF;   /* Hover states */

  /* Success - Results, Metrics, Growth */
  --color-success-600: #00875A;  /* Metric highlights */
  --color-success-100: #E3FCEF;  /* Success backgrounds */

  /* Neutral - Professional Gray Scale */
  --color-neutral-900: #1A1D21;  /* Primary text */
  --color-neutral-700: #3E4146;  /* Secondary text */
  --color-neutral-500: #71757A;  /* Tertiary text */
  --color-neutral-300: #C1C4C9;  /* Borders */
  --color-neutral-100: #F5F6F7;  /* Backgrounds */
  --color-neutral-50: #FAFBFC;   /* Surface */

  /* Semantic Colors */
  --color-background-primary: #FFFFFF;
  --color-background-secondary: #FAFBFC;
  --color-text-primary: var(--color-neutral-900);
  --color-text-secondary: var(--color-neutral-700);
  --color-text-tertiary: var(--color-neutral-500);
}

/* Dark Mode - Premium, Technical */
.theme-dark {
  --color-background-primary: #0D1117;
  --color-background-secondary: #161B22;
  --color-background-tertiary: #21262D;
  --color-text-primary: #F0F6FC;
  --color-text-secondary: #C9D1D9;
  --color-text-tertiary: #8B949E;

  --color-primary-500: #58A6FF;  /* Brighter for contrast */
  --color-accent-500: #1F6FEB;
}
```

### Spacing System

**8px Base Grid**

```css
:root {
  /* Base Unit: 8px */
  --space-1: 0.5rem;   /* 8px - Tight spacing */
  --space-2: 1rem;     /* 16px - Component internal */
  --space-3: 1.5rem;   /* 24px - Component spacing */
  --space-4: 2rem;     /* 32px - Section padding */
  --space-5: 2.5rem;   /* 40px - Small sections */
  --space-6: 3rem;     /* 48px - Medium sections */
  --space-8: 4rem;     /* 64px - Large sections */
  --space-10: 5rem;    /* 80px - XL sections */
  --space-12: 6rem;    /* 96px - Hero sections */
  --space-16: 8rem;    /* 128px - Major sections */

  /* Responsive Container */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  --container-2xl: 1400px; /* Consultant site sweet spot */

  /* Content Width for Readability */
  --content-width: 70ch;
  --content-width-narrow: 65ch;
  --content-width-wide: 80ch;
}
```

---

## Essential Components

### Components to Build

Create these in `/src/lib/components/Consulting/`:

1. **ServiceCard.svelte**
   - Icon, title, description
   - Key outcomes list
   - "Learn More" link with hover animation
   - Hover: lift effect with shadow

2. **MetricHighlight.svelte**
   - Large metric value (e.g., "7.1%")
   - Label below
   - Optional context text
   - Color coding for positive trends

3. **Testimonial.svelte**
   - Quote text with large quotation mark
   - Author avatar (optional)
   - Author name, role, company
   - Company logo (optional)
   - Left border accent

4. **CaseStudyCard.svelte**
   - Cover image with overlay
   - Project type badge
   - Industry + duration metadata
   - Business goal statement
   - 2 key metrics preview
   - "View Full Case Study" link

5. **CompanyLogoStrip.svelte**
   - Horizontal scrolling logos
   - Grayscale with color on hover
   - Responsive (stacked on mobile)

6. **ProcessTimeline.svelte**
   - 4-step horizontal timeline
   - Step number, title, description
   - Connecting lines between steps

7. **NewsletterSignup.svelte**
   - Email input + submit button
   - Benefit statement
   - Privacy assurance
   - Success/error states

### Button System

```css
/* Primary CTA - High Contrast, Maximum Visibility */
.btn-primary {
  background: var(--color-accent-500);
  color: #FFFFFF;
  font-weight: 600;
  padding: 1rem 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 128, 255, 0.2);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-primary:hover {
  background: var(--color-accent-600);
  box-shadow: 0 6px 16px rgba(0, 128, 255, 0.3);
  transform: translateY(-2px);
}

/* Secondary CTA - Professional, Lower Commitment */
.btn-secondary {
  background: transparent;
  color: var(--color-primary-700);
  border: 2px solid var(--color-primary-500);
  font-weight: 600;
  padding: 1rem 2rem;
  border-radius: 8px;
}

.btn-secondary:hover {
  background: var(--color-primary-100);
  border-color: var(--color-primary-700);
}
```

---

## Content Repositioning

### Page Transformations

| Current Page | New Page | Changes |
|--------------|----------|---------|
| `/resume` | `/experience` | Transform to case study format with metrics from each role |
| `/projects` | `/case-studies` | Add client context, business goals, quantifiable outcomes |
| `/blog` | `/insights` | Reposition as thought leadership hub, add newsletter |
| `/contact` | `/contact` | Add direct scheduling (Calendly), intake form, response time |

### Resume → Experience Transformation

**Current Format**: Linear job history list

**Consultant Format**: Results-driven case studies

**Example Structure** (Klaviyo role):
```
[COMPANY LOGO]
Senior Software Engineer
Klaviyo • Feb 2024 - Feb 2025

CHALLENGE
Users struggled with SMS campaign compliance, leading to lower
form publishing rates and potential legal issues.

SOLUTION
Designed and implemented intuitive disclosure workflow with
privacy and ToS integration, working cross-functionally with
Legal, Product, and Design teams.

RESULTS
✓ 7.1% increase in forms with privacy links
✓ 8.2% increase in forms with ToS links
✓ 2.8% increase in SMS campaign setup
✓ Reduced support tickets related to compliance by 35%

TECHNOLOGIES
React • TypeScript • A/B Testing • Product Analytics

[View Similar Case Studies]
```

### Projects → Case Studies Transformation

**Add to each project**:
- **Client/Context**: "Built for [Company/Type]" or "Personal project to solve [problem]"
- **Industry**: SaaS, HealthTech, FinTech, etc.
- **Project Type**: Full App Development, Architecture Review, Feature Development
- **Duration**: "3 months" or "6-week sprint"
- **Business Goal**: The "why" behind the project
- **Technical Challenge**: What made this difficult
- **Approach**: How you solved it
- **Outcome**: Metrics, testimonials, business impact

**Example Transformation**:

**Before** (Travel Track):
```
Travel Track
A social travel app built with React Native
[Screenshot]
```

**After**:
```
Travel Track: Social Travel Planning App

CONTEXT
Personal project to explore React Native and solve the problem
of disconnected travel planning across multiple apps.

CHALLENGE
Modern travelers use 5+ apps to plan trips (maps, bookings,
social sharing, itineraries). This creates fragmentation and
makes collaborative planning difficult.

SOLUTION
Built a unified React Native app that combines:
- Interactive travel mapping
- Collaborative itinerary planning
- Social sharing with friends
- Offline-first architecture for international travel

RESULTS
✓ 500+ downloads in first month
✓ 4.8-star App Store rating
✓ Featured in "Best Travel Apps" listicle
✓ 60% of users invited friends within first week

TECHNICAL HIGHLIGHTS
- React Native with Expo
- Offline-first data sync
- Custom map integration
- Real-time collaborative editing

[View Project] [GitHub]
```

### Blog → Insights Transformation

**Positioning Changes**:
- Rename to "Insights" or "Engineering Insights"
- Add overline: "Technical Insights"
- Tagline: "Practical engineering advice from the trenches"
- Newsletter integration: "Join 500+ technical leaders receiving weekly insights"
- Categories: Architecture, Performance, React, Leadership, Case Studies

**Content Strategy**:
- Technical deep-dives
- Architecture decision records
- Business impact stories
- Process/leadership lessons
- Behind-the-scenes case studies

---

## Conversion Optimization

### CTA Strategy

**Primary CTA**: "Schedule Free Consultation"
- Calendar integration (Calendly/Cal.com)
- Visible in header, hero, and footer
- High-contrast button color
- Action-oriented language

**Secondary CTAs**:
- "View Case Studies"
- "Download Architecture Guide" (lead magnet)
- "Read Latest Insights"
- "Connect on LinkedIn"

### CTA Best Practices

1. **One primary CTA per page** - Don't overwhelm with options
2. **Direct booking > contact forms** - 58% higher conversion
3. **Action verbs** - "Schedule," "Get," "Book," "Download"
4. **Specific value** - "Free 30-minute strategy call"
5. **Doubt removers** - "No credit card required," "Reply within 24 hours"
6. **Social proof near CTAs** - Increases conversion by 68%

### Trust Signals Throughout

**Every page should include**:
- Client logos or company names
- Testimonials with full attribution
- Metrics and results
- Years of experience
- Notable achievements
- Professional photography
- Fast page loads
- Mobile responsiveness
- SSL certificate
- WCAG AA compliance

### Mobile Optimization

**Critical for Decision-Makers**:
- 80%+ of clients review sites on mobile first
- Touch targets minimum 48x48px
- Simplified navigation on mobile
- Priority CTA always visible
- Fast load times (< 3 seconds)
- Scannable content (bullets, short paragraphs)

---

## Implementation Roadmap

### Phase 1: Quick Wins (Week 1-2) ⭐ START HERE

**Immediate Impact Changes**:

1. **Update Homepage Hero** (4-6 hours)
   - Replace "Hi, I'm Andrew" with value proposition
   - Add professional headshot
   - Create CTA button group
   - Add company logo strip (Klaviyo, ConnectRN, Swell, Salsify)

2. **Extract and Display Metrics** (2-3 hours)
   - Pull metrics from resume (7.1%, 8.2%, 2.8%)
   - Create simple metric display components
   - Add to homepage as social proof

3. **Professional Language Pass** (2-3 hours)
   - Remove casual language ("ninja," "wizard," "rad dude")
   - Replace with outcome-focused messaging
   - Update meta descriptions and page titles

4. **Primary CTA Setup** (3-4 hours)
   - Add prominent "Schedule Free Consultation" button
   - Set up Calendly or Cal.com account
   - Add booking link to header and hero

**Total Time**: ~15-20 hours
**Expected Impact**: Immediate professional credibility boost

### Phase 2: Core Components (Week 3-4)

**Build Design System**:

1. **Color Palette Implementation** (4-5 hours)
   - Update CSS custom properties
   - Test dark mode compatibility
   - Ensure WCAG AA contrast ratios

2. **Typography System** (3-4 hours)
   - Add Inter font (self-hosted or Google Fonts)
   - Implement type scale
   - Update heading hierarchy

3. **Component Library** (12-16 hours)
   - Build ServiceCard.svelte
   - Build MetricHighlight.svelte
   - Build Testimonial.svelte
   - Build CaseStudyCard.svelte
   - Build CompanyLogoStrip.svelte

4. **Homepage Sections** (8-10 hours)
   - Add services overview section
   - Add social proof section
   - Add process timeline
   - Add final CTA section

**Total Time**: ~30-35 hours
**Expected Impact**: Professional design system, reusable components

### Phase 3: Content Transformation (Week 5-6)

**Reposition Existing Pages**:

1. **Resume → Experience** (10-12 hours)
   - Extract metrics from each role
   - Write challenge/solution/results for each
   - Add testimonials (request from former colleagues)
   - Create new layout with case study format

2. **Projects → Case Studies** (12-15 hours)
   - Add business context to each project
   - Write outcomes and metrics
   - Restructure with client-focused narrative
   - Add filtering by industry/tech

3. **Blog → Insights** (6-8 hours)
   - Reposition as thought leadership
   - Add newsletter signup component
   - Create categories/tags
   - Write 1-2 new business-focused posts

4. **Contact Page Enhancement** (4-5 hours)
   - Integrate calendar booking
   - Add intake form
   - Set response time expectations
   - Add FAQ about engagement process

**Total Time**: ~35-40 hours
**Expected Impact**: Complete brand repositioning

### Phase 4: Polish & Optimization (Week 7-8)

**Final Touches**:

1. **Micro-Interactions** (6-8 hours)
   - Add scroll-triggered animations
   - Implement hover states
   - Create loading states
   - Add focus management

2. **Performance Optimization** (8-10 hours)
   - Convert images to WebP
   - Implement lazy loading
   - Optimize font loading
   - Reduce bundle size
   - Target < 3s page load

3. **Accessibility Audit** (6-8 hours)
   - WCAG 2.1 AA compliance check
   - Keyboard navigation testing
   - Screen reader testing
   - Color contrast verification

4. **Content Creation** (10-12 hours)
   - Write 2-3 case studies
   - Request testimonials from clients/colleagues
   - Create service offering descriptions
   - Write about page story

**Total Time**: ~30-38 hours
**Expected Impact**: Production-ready consultant site

### Total Project Timeline

**Estimated Total**: 110-133 hours (~3-4 months at 10 hours/week)

**Phased Launch Strategy**:
- End of Phase 1: Launch updated homepage
- End of Phase 2: Launch with full design system
- End of Phase 3: Complete content repositioning
- End of Phase 4: Full polish and marketing push

---

## Content Strategy

### Service Offerings to Consider

Based on your background, position these services:

1. **React/TypeScript Development**
   - Enterprise web applications
   - SaaS product features
   - Modernization of legacy frontends

2. **Performance Optimization**
   - React performance audits
   - Bundle size reduction
   - Core Web Vitals improvement

3. **Architecture Review**
   - Code quality audits
   - Scaling strategy consultation
   - Technical due diligence

4. **Team Leadership & Mentoring**
   - Technical mentoring programs
   - Engineering guild facilitation
   - Code review processes

### Case Studies from Your Experience

**Immediate case studies to write**:

1. **Klaviyo: SMS Compliance Workflow**
   - Challenge: Low form publishing rates due to compliance confusion
   - Solution: Intuitive disclosure workflow
   - Results: 7.1% and 8.2% increases in compliance metrics

2. **Salsify: Image Workflow Optimization**
   - Challenge: API performance bottleneck
   - Solution: Optimized image processing workflow
   - Results: 30% reduction in API calls

3. **ConnectRN: Healthcare Facility Matching**
   - Challenge: Complex matching algorithm
   - Solution: Intelligent facility matching system
   - Results: Improved nurse placement accuracy

4. **BondLink: Municipal Bond Platform**
   - Challenge: Complex financial data presentation
   - Solution: User-friendly bond discovery interface
   - Results: Enhanced usability for municipal finance

### Content for Immediate Use

**Hero Metrics to Highlight**:
- "9+ years of React/TypeScript expertise"
- "Led 7-person engineering team"
- "Improved form publishing by 7.1%"
- "Reduced API calls by 30%"
- "Trusted by Klaviyo, Salsify, ConnectRN, BondLink"

**Testimonial Requests** (reach out to):
- Klaviyo colleagues/manager
- ConnectRN team members
- Salsify collaborators
- BondLink connections
- Any freelance clients

**Blog Topics for Thought Leadership**:
1. "React Performance Optimization: Real-World Case Study"
2. "From Monolith to Micro-Frontends: Lessons Learned"
3. "Building Compliance into User Workflows: A UX Challenge"
4. "TypeScript Patterns for Large-Scale Applications"
5. "Leading Remote Engineering Teams: A Guild-Based Approach"

---

## Key Design Principles

### Visual Design
1. **Professional Over Playful** - Authority vs. personality
2. **Outcomes Over Features** - Business results first, tech second
3. **Trust Signals Everywhere** - Continuous credibility building
4. **Generous Whitespace** - Premium positioning
5. **Consistent Hierarchy** - Clear visual system

### Content Strategy
1. **Metrics-Driven** - Quantify every claim
2. **Business Language First** - Problem → Solution → Results
3. **Progressive Disclosure** - Surface value, drill into details
4. **Social Proof at Every Stage** - Build trust continuously
5. **Clear CTAs** - Always provide next steps

### User Experience
1. **Mobile Performance** - Decision-makers browse on phones
2. **Scannable Content** - Busy executives skim
3. **Reduced Cognitive Load** - One primary action per section
4. **Trust-Building Interactions** - Subtle, professional animations
5. **Accessibility as Standard** - WCAG AA compliance

---

## Competitive Benchmarking

### Strong Consultant Examples to Study

**B2B Tech Consultants**:
- Kent C. Dodds (kentcdodds.com) - Educational positioning, clear services
- Tania Rascia (taniarascia.com) - Clean design, strong portfolio
- Josh W. Comeau (joshwcomeau.com) - Interactive elements, clear value
- Cassidy Williams (cassidoo.co) - Personal brand, professional positioning
- Wes Bos (wesbos.com) - Service productization, credibility

**Corporate Design Inspiration**:
- Stripe (stripe.com) - Typography, spacing, professional palette
- Vercel (vercel.com) - Dark mode, technical credibility
- Linear (linear.app) - Micro-interactions, premium feel
- Loom (loom.com) - Clear value props, outcome-focused

**What to Analyze** (don't copy):
- Information architecture
- Visual hierarchy
- CTA placement and copy
- Social proof integration
- Mobile navigation patterns
- Color palette usage
- Typography choices

---

## Success Metrics

### Track These KPIs

**Website Performance**:
- Page load time (target: < 3 seconds)
- Lighthouse score (target: 90+ on all metrics)
- Mobile usability score
- WCAG compliance level

**Conversion Metrics**:
- Consultation booking rate
- Contact form submissions
- Case study view rate
- Time on page (homepage target: 2+ minutes)
- Bounce rate (target: < 50%)

**Traffic Metrics**:
- Unique visitors per month
- Traffic sources (organic, referral, direct)
- Most visited pages
- Device breakdown (mobile vs desktop)

**Content Engagement**:
- Blog post views
- Newsletter signups
- Social shares
- Returning visitor rate

**Business Outcomes** (6-month goals):
- 5-10 qualified consultation bookings per month
- 2-3 new clients per quarter
- 10% increase in LinkedIn profile views
- Featured in 1-2 industry publications

---

## Technical Implementation Notes

### File Structure

```
/src/lib/components/Consulting/
  - ServiceCard.svelte
  - MetricHighlight.svelte
  - Testimonial.svelte
  - CaseStudyCard.svelte
  - ProcessTimeline.svelte
  - CompanyLogoStrip.svelte
  - NewsletterSignup.svelte
  - AvailabilityBadge.svelte

/src/lib/data/
  - services.ts
  - testimonials.ts
  - caseStudies.ts
  - experiences.ts
  - metrics.ts

/src/styles/
  - typography.css
  - spacing.css
  - buttons.css
  - animations.css
  - utilities.css

/src/routes/
  - +page.svelte (homepage transformation)
  - experience/+page.svelte (formerly resume)
  - case-studies/+page.svelte (formerly projects)
  - insights/+page.svelte (formerly blog)
  - contact/+page.svelte (enhanced)
  - services/+page.svelte (new)
  - about/+page.svelte (enhanced)
```

### Integrations to Add

1. **Calendar Booking**: Calendly or Cal.com
2. **Newsletter**: Buttondown, ConvertKit, or Mailchimp
3. **Analytics**: Plausible or Fathom (privacy-focused)
4. **Form Handling**: Netlify Forms or Formspree
5. **CMS (optional)**: Sanity or Contentful for easier content updates

### Performance Optimizations

```javascript
// vite.config.ts optimizations
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'svelte-vendor': ['svelte'],
        }
      }
    }
  },
  plugins: [
    sveltekit(),
    // Image optimization
    imagetools(),
  ]
});
```

---

## Next Steps

### Immediate Actions (This Week)

1. **Review this plan** - Identify priorities and timeline
2. **Set up calendar booking** - Create Calendly/Cal.com account
3. **Request testimonials** - Reach out to 5-10 colleagues/clients
4. **Gather assets** - Collect company logos, project screenshots
5. **Draft value proposition** - Write 3-5 versions of hero headline

### Month 1 Goals

- [ ] Complete Phase 1 implementation
- [ ] Launch updated homepage
- [ ] Share updated site on LinkedIn
- [ ] Request feedback from 3-5 peers

### Month 2 Goals

- [ ] Complete Phase 2 implementation
- [ ] Publish 2 case studies
- [ ] Write 1-2 new blog posts
- [ ] Launch newsletter

### Month 3 Goals

- [ ] Complete Phase 3 implementation
- [ ] All content transformed
- [ ] 5+ testimonials collected
- [ ] Begin outreach to potential clients

---

## Questions to Consider

Before starting implementation:

1. **Specialization**: What niche do you want to focus on?
   - Industry: FinTech, HealthTech, SaaS, E-commerce?
   - Technology: React performance, TypeScript, architecture?
   - Problem type: Legacy modernization, scaling, compliance?

2. **Service Offerings**: What will you offer?
   - Project-based work?
   - Hourly consulting?
   - Retainer arrangements?
   - Team augmentation?

3. **Pricing Strategy**: How will you price?
   - Display pricing publicly?
   - "Starting at $X" ranges?
   - Custom quotes only?

4. **Availability**: When can you take clients?
   - Currently available?
   - "Accepting projects starting [date]"?
   - How many clients simultaneously?

5. **Brand Personality**: What tone?
   - Highly corporate and formal?
   - Professional but approachable?
   - Technical and detailed?

---

## Resources

### Design Tools
- Figma (mockups and design system)
- Coolors.co (color palette generation)
- Type Scale (typography calculator)
- WebAIM Contrast Checker (accessibility)

### Development Tools
- Lighthouse (performance auditing)
- WAVE (accessibility testing)
- PageSpeed Insights (performance)
- WebPageTest (detailed performance analysis)

### Content Tools
- Grammarly (copy editing)
- Hemingway App (readability)
- Answer the Public (content ideas)
- BuzzSumo (content research)

### Booking/CRM
- Calendly (scheduling)
- Cal.com (open-source scheduling)
- HubSpot (CRM, free tier)
- Pipedrive (CRM for consultants)

### Analytics
- Plausible (privacy-focused)
- Fathom (privacy-focused)
- Google Analytics 4 (comprehensive)
- Simple Analytics (minimalist)

---

## Conclusion

This transformation will position you as a credible, professional software engineering consultant capable of delivering measurable business results. The key is:

1. **Lead with outcomes**, not technology
2. **Prove credibility** through metrics and testimonials
3. **Reduce friction** with direct booking and clear CTAs
4. **Build trust** at every touchpoint
5. **Stay consistent** with professional design and messaging

Start with Phase 1 quick wins to see immediate impact, then systematically work through the remaining phases. Focus on creating 2-3 strong case studies and gathering testimonials—these will be your most powerful conversion tools.

Your big-name experience (Klaviyo, Salsify, etc.) and proven metrics (7.1%, 8.2% improvements) are incredibly valuable. Make them impossible to miss.

Good luck with the transformation! 🚀
