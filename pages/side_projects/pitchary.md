---
layout: side_projects/app-landing
title: 'Pitchary'
accent_color: '#4d8dff'
permalink: '/pitchary/'
lang: en
appearance_preview: Pitchary’s dashboard with sample income, expenses and invoices
ads: false
section_title_prefix: pitchary-
use_oj_components: true
project_types: ['desktop-app']
open_source: true
product_landing: true
favicon: '/assets/images/side_projects/pitchary/favicon.png'
description: 'Pitchary is a free, local CRM for freelancers on Mac. Manage customers, plan follow-ups, create invoices and track payments. Available in English and German.'
meta_title: 'Pitchary – Free Local CRM & Invoicing for Mac'
meta_description: 'Free local CRM for Mac. Manage customers, plan follow-ups, create PDF and XRechnung invoices, track payments and connect MCP. No subscription.'
image: '/assets/images/side_projects/pitchary/mockups/dashboard_1200.webp'
image_alt: 'Pitchary dashboard showing income, expenses, unpaid invoices and proposal metrics using demo data'
hero:
    product: pitchary
    heading: CRM
    subheading: for freelancers
    lead: Manage customers, plan follow-ups and create invoices. Track offers and payments locally on your Mac.
    video_src: /assets/videos/side_projects/pitchary/Pitchary.mp4
    video_poster: /assets/videos/side_projects/pitchary/Pitchary-Cover.png
    video_poster_alt: 'Pitchary’s paper plane icon on a blue background beside an accepted pitch and a paid invoice. From pitch to payment. A local CRM for freelancers.'
    nav:
        - [Features, '#kunden']
        - [Invoices, '#rechnungserstellung']
        - [Automation, '#integrations']
        - [Privacy, '#privacy']
    facts:
        - [XRechnung, Export invoice XML]
        - [OCR, Read scanned invoices]
        - [Win rates, Track sales performance]
        - [MCP, Add contacts from chat]
    final_heading: From first contact
    final_subheading: to paid invoice.
software_application:
    in_language: ['en', 'de']
    provider_id: 'oliver_jessner'
    application_category: 'BusinessApplication'
    operating_system: 'macOS 27.2+ · Apple Silicon'
    macos_minimum: '27.2'
    software_version: '4.0.0'
    release_url: 'https://github.com/oliverjessner/pitchary/releases/tag/v4.0.0'
    download_url: 'https://github.com/oliverjessner/pitchary/releases/download/v4.0.0/Pitchary_4.0.0_aarch64.dmg'
    code_repository: 'https://github.com/oliverjessner/pitchary'
    software_help: 'https://github.com/oliverjessner/pitchary/blob/v1.3.0/README.md'
    homebrew_command: 'brew install --cask oliverjessner/tap/pitchary'
    price: '0'
    price_currency: 'EUR'
    is_accessible_for_free: true
    feature_list:
        - 'Manage leads, customers and contacts with tags, phone numbers and billing addresses'
        - 'Reuse services and track offered and agreed prices'
        - 'Track offers, conversations, price negotiations and planned follow-ups'
        - 'Create invoice drafts from offers or custom line items, then issue PDF and optional XRechnung XML'
        - 'Import income and expense invoice PDFs with local text extraction and OCR'
        - 'Optionally recognize expense invoice details with your own OpenAI API key'
        - 'Review payments, customer revenue, expenses and sales win rates on the dashboard'
        - 'Automatically import invoice PDFs from watched folders'
        - 'Use local MCP tools for CRM records, contact editing, offer notes, follow-ups and selected offer archiving'
        - 'Review MCP reads, changes and results in a persistent activity log'
        - 'English and German interfaces with saved light and dark appearance'
sections:
  - type: cards
    id: use-cases
    heading: A CRM for your own customer base
    items:
      - title: Freelancers
        text: Keep track of customers, proposals and unpaid invoices in your daily work.
      - title: Independent consultants
        text: Record conversations and negotiated prices for each engagement.
      - title: Solo service providers
        text: Reuse your services and review revenue by customer.
  - type: feature
    id: kunden
    eyebrow: Customers & services
    heading: Manage customers and contacts
    text: Keep companies, contact people and billing details together.
    points:
      - Organize leads and customers with colored tags and searchable lists
      - Save contact details, phone numbers, roles and LinkedIn links
      - Maintain customer numbers and structured billing addresses
    image: customers
    alt: Pitchary customer overview with company logos, contacts and customer status
    caption: Customers & services · Enlarge screenshot ↗
    open_full: true
  - type: feature
    id: angebote
    eyebrow: Pipeline & follow-ups
    heading: Follow each offer from pitch to decision
    text: Keep prices, conversations and the next step with the offer.
    points:
      - Reuse services and link offers to customers and contacts
      - Record conversations and negotiated prices
      - Plan dated follow-ups separately from completed contact activity
    image: pipeline
    alt: Pitchary pipeline with proposals, statuses and sales stages
    caption: Pipeline & follow-ups · Enlarge screenshot ↗
    open_full: true
    reverse: true
  - type: feature
    id: rechnungserstellung
    eyebrow: Invoice creation
    heading: Turn agreed work into an invoice
    text: Start from offers or your own line items. Save a draft, review it and issue the invoice when ready.
    points:
      - Combine several offers for the same customer in one invoice
      - Preview drafts without using an invoice number
      - Generate PDFs and optional locally validated XRechnung XML
      - Keep issued document details fixed when customer or company data changes
    image: finance-settings-creation
    alt: Pitchary invoice creation settings for bank details, payment terms, tax treatment and invoice numbering
    caption: Invoice creation · Enlarge screenshot ↗
    open_full: true
  - type: feature
    id: rechnungen
    eyebrow: Invoices & finances
    heading: Import invoice PDFs and track payments
    text: Keep existing income and expense invoices alongside the invoices you create.
    points:
      - Extract text and scans locally, then review invoice details
      - Optionally recognize expense invoices with your own OpenAI API key
      - Track open, paid and overdue invoices and their payment dates
    image: invoices
    alt: Pitchary sales invoices with amounts, due dates and payment status
    caption: Invoices & finances · Enlarge screenshot ↗
    open_full: true
  - type: feature
    id: auswertungen
    eyebrow: Revenue & dashboard
    heading: See revenue, expenses and outstanding payments
    text: Review customer totals and the results of your sales work.
    points:
      - Compare revenue by customer and expenses by supplier
      - Search customer invoice totals for a selected year
      - Review income, expenses, overdue payments and sales win rates on the dashboard
    image: finance-customers
    alt: Pitchary revenue overview showing top customers, largest expenses and invoice totals by customer
    caption: Revenue & dashboard · Enlarge screenshot ↗
    open_full: true
  - type: gallery
    id: screenshots
    eyebrow: Inside the app
    heading: Pitchary in screenshots
    text: Open a screenshot to explore the details.
    items:
      - image: services
        caption: Services & pricing
        alt: Saved services and prices in Pitchary
      - image: invoices-payable
        caption: Supplier invoices
        alt: Pitchary supplier invoices with payment status
      - image: employees
        caption: People & contact details
        alt: Pitchary contact directory with people, companies and contact details
      - image: finance-settings-recognition
        caption: Invoice recognition
        alt: Pitchary settings for OCR and optional AI recognition
      - image: finance-settings-watcher
        caption: Folder watching
        alt: Pitchary settings for watched invoice folders
      - image: finance-settings
        caption: Language & appearance
        alt: Pitchary’s General settings in dark mode with language and appearance options
    open_full: true
  - type: panels
    id: data
    heading: Create and import invoices locally
    items:
      - title: Create and export
        text: Prepare invoice drafts and issue PDFs with optional XRechnung XML. Numbering, calculation and document generation run locally.
      - title: Review the data
        text: Import existing invoice PDFs, check extracted details and track payments. Watched folders can add new PDFs automatically.
      - title: Back up locally
        text: CRM data stays in a local SQLite database. Backup and restore scripts are available when running from the repository.
        caption_links:
          - label: Backup script
            source: scripts/backup.js
          - label: Restore script
            source: scripts/restore.js
    notes:
      - Issued documents keep their original details after customer or company information changes.
    note_link:
      label: Invoice creation guide ↗
      source: docs/INVOICE_CREATION.md
  - type: overview
    id: folder-monitoring
    eyebrow: Folder monitoring
    heading: Import invoice folders automatically
    lead: Choose separate folders for revenue and expenses.
    points:
      - Pitchary imports PDFs at startup and monitors changes while the app is running.
      - Check the status or start a manual scan.
  - type: cli
    id: cli
    eyebrow: CLI and automation
    heading: Query your CRM from the terminal.
    text: Look up customers, contacts and offers in your local database. The developer CLI runs from the Pitchary source repository and returns JSON.
    terminal_title: Pitchary — read-only queries
    commands:
      - export DATABASE_PATH="/absolute/path/pitchary.sqlite"
      - npm run --silent cli -- list
      - npm run --silent cli -- pitchary_list_customers
      - npm run --silent cli -- pitchary_list_persons
      - >-
        npm run --silent cli -- pitchary_list_offers '{"limit":5}'
    outputs:
      - [list, Discover available read-only tools]
      - [search, Filter customers and contacts]
      - [limit, Set the page size]
      - [JSON, Read results in a script]
    note: The CLI exposes only read-only MCP tools. Your CRM records stay unchanged.
    subheading: Run the CLI from the source repository
    points:
      - Clone the Pitchary repository and follow the <a href="https://github.com/oliverjessner/pitchary/blob/main/docs/CLI.md" target="_blank" rel="noopener noreferrer">setup instructions</a>. Run <code>npm install</code> with Node.js 26 in the project folder.
      - Replace the example path with the absolute path to your existing <code>pitchary.sqlite</code> file.
      - Run <code>list</code> to see which filters each tool accepts. Pass filters as a single JSON object.
    docs_url: https://github.com/oliverjessner/pitchary/blob/main/docs/MCP.md#tools
    docs_label: MCP tool names and filters
  - type: panels
    id: integrations
    eyebrow: Integrations
    heading: Access CRM data through MCP
    text: Find CRM records, prepare follow-ups and review your MCP client's activity.
    items:
      - title: Customers and contacts
        points:
          - Search for customers, contacts and services.
          - Create records, link contacts and assign existing tags.
          - Edit active contacts' names, email, phone, role and LinkedIn link.
      - title: Offers and follow-ups
        points:
          - Find offers, read their history and add notes.
          - Plan dated follow-ups and explicitly mark them complete.
          - Preview archiving eligibility, then archive or restore selected offers.
      - title: MCP activity log
        points:
          - Review saved tool calls, including reads, errors and partial results.
          - Filter by outcome or read/write operation and inspect details.
          - Keep the log separate from customer and offer contact history.
        links:
          - label: Set up your MCP client ↗
            source: docs/MCP.md
    notes:
      - Customer and service editing, offer prices and statuses, permanent deletion and financial writes stay in the app.
    snippet:
      summary: MCP launch command for the default installation
      intro: Open the current app once to prepare its database. This command uses Pitchary in the Applications folder with the default database; adjust the path for a custom data folder.
      title: Start the local MCP server
      command: |-
        "/Applications/Pitchary.app/Contents/Resources/runtime/bin/node" \
          "/Applications/Pitchary.app/Contents/Resources/runtime/app/src/mcp/server.js" \
          --database "$HOME/Library/Application Support/com.pitchary.app/pitchary.sqlite"
      caption: Your MCP client still needs to be configured to use this server. The guide includes the full client configuration.
  - type: panels
    id: privacy
    heading: What stays local, what goes to OpenAI?
    items:
      - title: Local processing
        points:
          - Store customers, proposals and invoice data on your Mac.
          - Extract PDF text and read scanned documents locally with OCR.
          - Create invoice drafts, PDFs and validated XRechnung XML locally.
      - title: Optional AI recognition
        points:
          - Recognize expense invoice details with your own OpenAI API key.
          - Only extracted expense invoice text is sent; income invoice imports stay local.
          - Internet access and your own API access are required; API costs are additional.
    notes:
      - Customer logo lookups contact the supplied website or company domain. MCP clients handle returned data according to their own settings.
  - type: panels
    id: comparison
    heading: Does Pitchary fit your workflow?
    items:
      - title: For your own customer work
        points:
          - You work independently on a Mac.
          - You want to track contacts, proposals and payments together.
          - You want to manage your data locally.
      - title: Made for a local workflow
        points:
          - A personal CRM stored on your Mac.
          - Create PDF and optional XRechnung invoices, or import existing PDFs.
          - Review payments, revenue and sales results on the dashboard.
install:
    homebrew_text: One command installs the desktop app.
faq_topics: Invoices, follow-ups, automation and data privacy.
faq:
    - question: 'Which Macs can run Pitchary?'
      answer: 'The current download requires a Mac with Apple Silicon and macOS 27.2 or later.'
    - question: 'Which languages are available?'
      answer: 'Pitchary is available in English and German.'
    - question: 'Is Pitchary open source?'
      answer: 'Yes. The source code is available on GitHub under the MIT license.'
    - question: 'Do I need AI for my invoices?'
      answer: 'No. Invoice creation, PDF/XML generation, validation, text extraction and OCR run locally. Optional AI recognition uses your own OpenAI API key and sends extracted text from expense invoices only. Income invoice imports stay local and their details are completed manually.'
    - question: 'Can Pitchary create invoices?'
      answer: 'Yes. Start from a customer, one or more offers for that customer, or your own line items. Save and preview a draft, then issue it with a sequential invoice number and download the PDF. Issued documents retain their original details after customer or company information changes.'
    - question: 'Does Pitchary support XRechnung?'
      answer: 'Yes. You can choose XRechnung XML alongside the PDF when issuing an invoice. Validation runs locally and issuing waits until the required details and checks pass. No OpenAI key is needed.'
    - question: 'How do follow-ups work?'
      answer: 'Plan a follow-up with a due date on an offer and explicitly mark it complete when done. Planned tasks are shown separately from the history of conversations and contact attempts.'
    - question: 'What does folder watching import?'
      answer: 'Choose separate folders for sales and supplier invoices. Pitchary imports PDFs at app startup and when files change while the app is running. You can also start a manual scan.'
    - question: 'What can the MCP integration change?'
      answer: 'It can find and create customers, contacts and services, edit active contacts, read offers, add notes and plan or complete follow-ups. It can preview archiving eligibility and archive or restore selected offers after checking their current state. Customer and service editing, offer prices and statuses, permanent deletion and financial writes remain actions in Pitchary.'
    - question: 'Can I review MCP activity?'
      answer: 'Yes. Open MCP Activities for a persistent log of tool calls, including reads, errors and partial batch results. Filter by outcome or read/write operation, inspect details and page through earlier entries. The log stays separate from customer and offer contact history.'
    - question: 'Can I change the appearance?'
      answer: 'Yes. Choose Light or Dark under Settings → General → Appearance, or follow the system preference. Your choice is saved across app restarts.'
    - question: 'Is there a CLI?'
      answer: 'Yes. The Pitchary source repository includes a developer CLI for read-only queries. It requires Node.js 26 and an existing Pitchary database. The desktop installer does not install a CLI command.'
    - question: 'Does Pitchary cost anything?'
      answer: 'Pitchary is free and released under the MIT license. If you enable optional OpenAI recognition, you use your own API access and pay its associated costs.'
    - question: 'Why might macOS block the first launch?'
      answer: 'The app is currently not notarized. If macOS blocks the first launch, allow it in System Settings → Privacy & Security → Open Anyway.'
---
