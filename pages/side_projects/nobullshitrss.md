---
layout: side_projects/app-landing
title: 'NO-BULLSHIT-RSS'
accent_color: '#fedd3e'
body_classes: nobullshitrss
landing_script: no-bullshit-rss
favicon: '/assets/images/side_projects/no-bullshit-rss/favicon.png'
lang: en
appearance_preview: NO-BULLSHIT-RSS Analytics with feed statistics and article counts over time
open_source: true
product_landing: true
launch_badges:
    - name: 'Fazier'
      href: 'https://fazier.com/launches/no-bullshit-rss'
      image: 'https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=dark'
      alt: 'Launched on Fazier'
    - name: 'Aura++'
      href: 'https://auraplusplus.com/projects/no-bullshit-rss'
      image: 'https://auraplusplus.com/images/badges/featured-on-dark.svg'
      alt: 'Featured on Aura++'
    - name: 'PeerPush'
      href: 'https://peerpush.com/p/no-bullshit-rss'
      image: 'https://peerpush.com/p/no-bullshit-rss/badge.png'
      alt: 'NO-BULLSHIT-RSS on PeerPush'
permalink: '/no-bullshit-rss/'
description: 'A free, open-source RSS and Atom reader for Mac. Follow news, track keywords, group related stories and export your research.'
image: '/assets/images/side_projects/no-bullshit-rss/mockups/feed_cards_1920.webp'
image_alt: 'NO-BULLSHIT-RSS desktop reader showing a chronological card feed'
meta_description: 'Free, open-source RSS reader for Mac with keyword alerts, grouped digests, publisher rankings, exports, CLI and MCP. Local data. No account or subscription.'
meta_title: 'NO-BULLSHIT-RSS | Free Open-Source RSS Reader for Mac'
hero:
    product: no-bullshit-rss
    heading: Your feeds.
    subheading: Minus the bullshit.
    lead: Follow RSS and Atom feeds. Track keywords, group related coverage and keep your research on your Mac. Free, open source and without ads or subscriptions.
    video_src: /assets/videos/side_projects/no-bullshit-rss/NO-BULLSHIT-RSS.mp4
    video_poster: /assets/videos/side_projects/no-bullshit-rss/NO-BULLSHIT-RSS-Cover.png
    video_poster_alt: 'NO-BULLSHIT-RSS app icon with three headlines about the northern lights. Your news, on your Mac.'
    nav:
        - [Features, '#features']
        - [Watchdog, '#watchdog']
        - [Compare, '#comparison']
    facts:
        - [Watchdog, Get keyword alerts]
        - [Analytics, Compare publishers]
        - [Export, Save as Markdown or JSON]
        - [MCP + CLI, Query saved articles]
    final_eyebrow: No funnel. Just the app.
    final_heading: The web has enough bullshit.
    final_subheading: Your RSS reader doesn’t need any.
software_application:
    in_language: ['en', 'de']
    name: 'NO-BULLSHIT-RSS'
    provider_id: 'oliver_jessner'
    application_category: 'NewsApplication'
    operating_system: 'macOS 13+ on Apple Silicon'
    macos_minimum: '13'
    software_version: '2.3.2'
    release_url: 'https://github.com/oliverjessner/NO-BULLSHIT-RSS/releases/tag/v2.3.2'
    download_url: 'https://github.com/oliverjessner/NO-BULLSHIT-RSS/releases/download/v2.3.2/NO.BULLSHIT.RSS-2.3.2-arm64.dmg'
    code_repository: 'https://github.com/oliverjessner/NO-BULLSHIT-RSS'
    software_help: 'https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/v2.0.2/README.md'
    homebrew_command: 'brew install --cask oliverjessner/tap/no-bullshit-rss'
    compatibility_note: 'For Apple Silicon (M1 or newer), running macOS 13 Ventura or later.'
    price: '0'
    price_currency: 'EUR'
    is_accessible_for_free: true
    feature_list:
        - 'Chronological RSS and Atom reading with search and reading lists'
        - 'Daily, weekly and monthly digests of related coverage'
        - 'Local keyword watchdogs with optional macOS notifications'
        - 'Custom topic keywords and rules for unwanted coverage'
        - 'Saved publisher rankings from nine supported media'
        - 'Article-link import and Markdown, JSON, CSV or link-list exports'
        - 'CLI queries, explicit Watchdog management and read-only MCP access'
sections:
  - type: cards
    id: use-cases
    eyebrow: Who it is for
    heading: Read news. Follow topics. Collect research.
    items:
      - label: 01 / Reading
        title: Keep up with your sources
        text: Follow news sites and blogs in one chronological feed. Save useful articles to reading lists.
      - label: 02 / Monitoring
        title: Watch a name or topic
        text: Journalists and researchers can collect keyword matches across feeds, with optional Mac notifications.
      - label: 03 / Research
        title: Take your findings with you
        text: Review related coverage in a digest. Export selected results or query the saved library from the terminal.
  - type: workflows
    id: features
    eyebrow: Features
    heading: Your feeds, keyword alerts and publisher rankings.
    text: Choose a workflow. Your articles stay in the same local library.
    items:
      - label: Feed
        url: '#feed'
      - label: Digest
        url: '#digest'
      - label: Watchdog
        url: '#watchdog'
      - label: Topics
        url: '#topics'
      - label: Most read
        url: '#most-read'
    style: nbs-section--intro
  - type: rss-feature
    id: feed
    eyebrow: 01 / Feed
    heading: Read RSS and Atom feeds in order.
    lead: See what is new. Decide what matters. Move on.
    points:
      - <strong>Chronological means chronological.</strong> No ranking algorithm decides what should be important.
      - Search articles and filter by topic, source or reading list.
      - Switch between card and compact layouts.
      - Save, dismiss or open the original article directly.
    image: feed_cards
    alt: NO-BULLSHIT-RSS chronological feed in card view
    compact_image: feed_compact
    compact_alt: NO-BULLSHIT-RSS chronological feed in compact view
    style: nbs-feature
  - type: rss-feature
    id: digest
    eyebrow: 02 / Digest
    heading: Daily, weekly and monthly RSS digests.
    lead: Related coverage from multiple sources becomes one readable story cluster.
    points:
      - See which sources covered the same event.
      - Choose a daily, weekly or monthly view.
      - Save a story or mark it as digested.
    pills:
      - Multiple sources
      - Daily / Weekly / Monthly
      - Save story
      - Mark as digested
    pills_label: Digest features
    note: This is organization, not an AI-generated summary feed. The Digest clusters articles already stored in your reader.
    image: digest_month
    alt: Monthly Digest showing related RSS coverage grouped into story clusters
    style: nbs-feature nbs-feature--reverse
  - type: rss-feature
    id: watchdog
    eyebrow: 03 / Watchdog
    heading: Keyword alerts with Watchdog.
    lead: Your keywords. A local inbox for every match.
    points:
      - Match any keyword, require all keywords or exclude phrases.
      - Check titles, teasers and stored content.
      - Monitor all feeds or selected sources.
    pills:
      - Keyword rules
      - Local inbox
      - Read / Archive / Export
      - Optional macOS alerts
    pills_label: Watchdog features
    note: Notifications are opt-in and need macOS permission. Watchdog checks with RSS refreshes while the app runs, even with its window closed. Quitting the app stops monitoring.
    links:
      - label: Read Watchdog documentation →
        url: https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/v2.0.2/README.md#follow-keyword-alerts-with-watchdog
        external: true
    image: watchdog
    alt: Watchdog inbox with keyword rules, feed filters and matching RSS articles
    style: nbs-feature
  - type: story
    id: watchdog-automation
    image: /assets/images/side_projects/no-bullshit-rss/usage/watchdog.webp
    command: 'no-bullshit-rss watchdog matches --range 24h | node process.js'
    en:
      heading: Automate your news research
      text: Watchdog automatically scans the RSS feeds you choose for keywords that matter to you. Use the CLI or MCP to bring matches directly into your existing workflows.
      points:
        - Track mentions of competitors and other companies
        - Filter industry news automatically
        - Forward matches to other apps
        - Give AI agents access to the latest news
      command_intro: Send matches from the last 24 hours to your own Node.js script.
      closing: Your sources, your rules, your automation. Watchdog runs locally on your Mac.
      alt: Watchdog in Dark Mode showing three matching articles for the selected “Slop” rule
  - type: rss-feature
    id: topics
    eyebrow: 04 / Local topics
    heading: Local topic tags and content filters.
    text: Set strong, medium and weak keywords. Matching articles receive local topic tags.
    lead: Topic detection without sending your feed away.
    points:
      - Edit keywords and reclassify your existing library.
      - Exclude unwanted coverage from Digest with Bullshit rules.
      - 'Choose <strong>Bullshit: Clean</strong> to hide those articles in Feed too.'
    note: <span class="app-status-dot"></span> No external classification API. Edit rules and reprocess existing articles whenever you want.
    image: settings_topics
    alt: Topic settings with editable strong, medium and weak keyword rules
    topic_rule:
      name: AI
      levels:
        - [Strong, OpenAI, ChatGPT, LLM]
        - [Medium, Copilot, Gemini, Prompting]
        - [Weak, Model, Inference]
    style: nbs-feature nbs-feature--topics
  - type: rss-feature
    id: sources
    eyebrow: Source control
    heading: Add and manage RSS or Atom sources.
    points:
      - Add a feed URL under <strong>Settings → RSS Feeds</strong>.
      - Test, edit or remove sources and see their stored article counts.
      - Use <strong>fetch now</strong> or automatic updates while the app runs.
    image: settings_rss_feeds
    alt: RSS feed settings with source testing, editing and stored article counts
    sources: true
    style: nbs-sources
  - type: rss-feature
    id: most-read
    eyebrow: 05 / Publisher rankings
    heading: Most read, most commented and editor picks.
    text: Browse saved selections from Golem, WinFuture, ComputerBase, heise iX, t3n, TechCrunch, Ars Technica, WIRED and The Verge.
    points:
      - Choose one publisher or a combined view with duplicate URLs removed.
      - Keep each publisher’s selection labels. Editorial picks remain editorial picks.
      - Updates run every eight hours while the app runs, or when you choose <strong>Refresh</strong>.
    note: Add the publisher’s RSS feed first. Available lists vary; some sources need browser rendering. If an update fails, the last saved selection stays available.
    links:
      - label: Supported publishers and access requirements →
        url: https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/v2.0.2/docs/most-read-compatibility.md
        external: true
    image: most_read
    alt: Most read view with publisher selections, source labels and article cards
    style: nbs-feature
  - type: cards
    id: import-export
    eyebrow: Input, output and limits
    heading: Import article links. Export your research.
    items:
      - label: Input
        title: Links beyond your feeds
        text: Paste article URLs or open a plain text link list. Feed subscriptions are added separately in Settings → RSS Feeds.
      - label: Output
        title: Four export formats
        text: Export Feed, Digest or Watchdog results as Markdown, JSON, CSV or a link list. Active Feed and Watchdog filters are preserved.
      - label: Limits
        title: Publisher access still matters
        text: Feeds and article imports depend on the publisher’s response. Access restrictions and changed pages can prevent an update.
  - type: cli
    id: cli
    eyebrow: CLI and automation
    heading: Query your RSS library from the terminal.
    text: Read saved articles, publisher selections, digests and statistics. These queries open SQLite read-only. They do not fetch feeds or start the app.
    terminal_title: NO-BULLSHIT-RSS — read-only queries
    commands:
      - no-bullshit-rss articles last 10 --url --title
      - no-bullshit-rss articles top --medium t3n --json
      - no-bullshit-rss articles digest 10 --weekly
      - no-bullshit-rss stats --json
      - no-bullshit-rss articles last 10 --url --title | grep Nvidia
    outputs:
      - [stdout, Pipe-friendly results]
      - [stderr, Clean error output]
      - [JSON, Compact structured results]
      - [--choose, Interactive selection]
    note: Discovers the existing app database on macOS.
    subheading: Watchdog management can make changes.
    points:
      - Explicit commands create, edit or delete rules and change match states or notification settings.
      - These changes need the running desktop app. Reading an existing library does not.
      - Homebrew sets up the CLI automatically. For a DMG installation, <a href="https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/main/docs/cli.md#dmg-installation" target="_blank" rel="noopener noreferrer">link the bundled launcher once</a>.
    docs_url: https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/main/docs/cli.md
    docs_label: CLI setup and all commands
  - type: text
    id: integrations
    eyebrow: Integrations
    heading: Connect your saved library over MCP.
    text: Let an MCP client read stored articles, digests, reading lists, statistics and Watchdog matches.
    points:
      - Use <code>no-bullshit-rss mcp</code> as a stdio server in your client’s configuration.
      - MCP access is read-only. It cannot change rules, mark matches read or fetch new feeds.
      - Set up the app’s library first. Existing data can be read with the desktop app closed.
    links:
      - label: MCP configuration and available tools →
        url: https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/v2.0.2/docs/mcp.md
        external: true
  - type: cards
    id: privacy
    eyebrow: Privacy and local data
    heading: Your library stays on your Mac.
    items:
      - label: Stored locally
        title: Feeds and reading lists
        text: Articles, sources and reading lists live in a local SQLite database. No reader account is required.
      - label: Processed locally
        title: Your keywords do the work
        text: Topic detection and Watchdog use local rules. Articles are not sent to an external classification API.
      - label: Network access
        title: Updates contact publishers
        text: Downloads, feed refreshes, link imports and publisher rankings need internet access. MCP clients handle returned text according to their own settings.
    style: nbs-section--principles
  - type: comparison
    id: comparison
    title_id: nbs-comparison-title
    heading: NO-BULLSHIT-RSS vs. NetNewsWire vs. Inoreader
    text: Choose the reader that fits your workflow.
    recommendation: Choose NO-BULLSHIT-RSS for local research, keyword alerts and terminal access.
    operation_note: Monitoring runs while the Mac app is running. Quitting the app stops feed refreshes and Watchdog checks.
    checked_date: '2026-11-09'
    checked_label: 9 November 2026
    sources:
      - label: NO-BULLSHIT-RSS v2.0.2 guide
        url: https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/v2.0.2/README.md
    columns:
      - Compare
      - NO-BULLSHIT-RSS
      - NetNewsWire
      - Inoreader
    rows:
      - - Platforms
        - Mac · Apple Silicon
        - Mac, iPhone and iPad
        - Web, iOS and Android
      - - Cost
        - Free · MIT License
        - Free · Open source
        - Free plan; Pro subscription
      - - Library
        - Local, no account required
        - Direct feeds; optional iCloud or RSS-service sync
        - Account-based, synced across devices
      - - Automation
        - CLI, read-only MCP and local keyword Watchdogs
        - AppleScript on Mac
        - Rules and monitoring feeds with Pro
      - - Best fit
        - Local research and terminal workflows
        - Reading across Apple devices
        - Cloud-based monitoring
    eyebrow: Compare RSS readers
    hint: Scroll sideways to compare all three readers.
install:
    legacy_id: download
    title_id: download-title
faq_topics: Feeds, keyword alerts, automation and privacy.
faq:
    - question: 'Is NO-BULLSHIT-RSS free?'
      answer: 'Yes. It is open-source software with no subscription, ads, account or paid tier.'
    - question: 'Is it open source?'
      answer: 'Yes. The complete source is available under the MIT License on GitHub.'
      button_label: 'Open repository'
      button_href: 'https://github.com/oliverjessner/NO-BULLSHIT-RSS'
    - question: 'Where is my data stored?'
      answer: 'Feeds, articles and reading lists are stored in a local SQLite database on your Mac. Refreshing sources and importing links makes network requests to publishers.'
    - question: 'Does topic detection send articles to an AI API?'
      answer: 'No. Topic detection is local and rule-based, using strong, medium and weak keywords that you can edit.'
    - question: 'What does the Digest do?'
      answer: 'It groups related coverage already in your reader into story clusters for daily, weekly or monthly review. It does not generate AI summaries.'
    - question: 'How does Watchdog work?'
      answer: 'Watchdog checks titles, teasers and stored content against your keywords. Matches appear in a local inbox. It runs with feed refreshes while the app is running, even with its window closed. Quitting stops monitoring. Notifications are optional and need macOS permission.'
    - question: 'Can I use it from the terminal?'
      answer: 'Yes. CLI queries read your existing library without fetching feeds or starting the app. Explicit Watchdog management commands can change rules, match states and notification settings through the running app. Homebrew installs the bundled command; DMG users link its launcher once.'
      button_label: 'CLI setup and commands'
      button_href: 'https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/main/docs/cli.md'
    - question: 'Does the reader support Atom feeds?'
      answer: 'Yes. Add an RSS or Atom feed URL under Settings → RSS Feeds, test it and fetch the first articles.'
    - question: 'What can I import and export?'
      answer: 'Import article URLs by pasting links or opening a plain text link list. Export Feed, Digest or Watchdog results as Markdown, JSON, CSV or a link list. This is article-link import, not an OPML feed-list import.'
    - question: 'Can I connect an MCP client?'
      answer: 'Yes. The bundled no-bullshit-rss mcp command exposes saved articles, digests, statistics and Watchdog data over stdio. MCP access is read-only. It cannot fetch feeds, change rules or mark articles read.'
      button_label: 'MCP setup'
      button_href: 'https://github.com/oliverjessner/NO-BULLSHIT-RSS/blob/v2.0.2/docs/mcp.md'
    - question: 'Can I install it with Homebrew?'
      answer: 'Yes. Run brew install --cask oliverjessner/tap/no-bullshit-rss to install the desktop app and its bundled CLI.'
    - question: 'Which operating systems are supported?'
      answer: 'The current download requires macOS 13 Ventura or later and Apple Silicon (M1 or newer). It is not a Windows, Linux or Intel Mac installer.'
---
