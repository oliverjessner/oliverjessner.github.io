---
layout: side_projects/app-landing
title: 'PineFetch'
accent_color: '#5af4d4'
lightbox: true
favicon: '/assets/images/side_projects/pinefetch/favicon.png'
lang: en
appearance_preview: PineFetch’s download window with a video preview and queued downloads
open_source: true
product_landing: true
launch_badges:
    - name: 'Fazier'
      href: 'https://fazier.com/'
      image: 'https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light'
      alt: 'Launched on Fazier'
    - name: 'Aura++'
      href: 'https://auraplusplus.com/projects/pinefetch'
      image: 'https://auraplusplus.com/images/badges/featured-on-dark.svg'
      alt: 'Featured on Aura++'
      title: 'View this project on Aura++'
    - name: 'PeerPush'
      href: 'https://peerpush.com/p/pinefetch'
      label: 'PineFetch on PeerPush'
image: '/assets/images/side_projects/pinefetch/mockups/download_1200.webp'
permalink: '/pinefetch/'
description: 'A free Mac app to download videos, transcribe speech, run OCR, generate AI summaries and ask questions about saved transcripts.'
meta_description: 'Download videos on your Mac, transcribe speech, run OCR and use AI summaries or Ask this Video to explore saved transcripts. Free and open source.'
meta_title: 'PineFetch: Video Downloads, Transcripts, OCR & AI for Mac'
hero:
    product: pinefetch
    heading: Save videos and audio.
    subheading: Transcribe. Run OCR.
    lead: Search your transcripts and find words shown on screen. Get an AI summary or ask questions about a saved transcript.
    video_src: /assets/videos/side_projects/pinefetch/PineFetch.mp4
    video_poster: /assets/videos/side_projects/pinefetch/PineFetch-Cover.png
    video_poster_alt: 'PineFetch’s mint-green clapperboard icon beside four video thumbnails. Download videos. Search every word.'
    nav:
        - [Features, '#features']
        - [Screenshots, '#screenshots']
    facts:
        - [Playlists, Queue every video]
        - [Subtitles, Keep original tracks]
        - [Social stats, Save view counts]
        - [CLI, Automate downloads]
    final_heading: Save a video.
    final_subheading: Search every word.
software_application:
    in_language: ['en', 'de']
    provider_id: 'oliver_jessner'
    application_category: 'MultimediaApplication'
    operating_system: 'macOS 11+ on Apple Silicon; local transcription requires macOS 14+; online Social Insights require macOS 13.5+'
    macos_minimum: '11'
    homebrew_command: 'brew install --cask oliverjessner/tap/pinefetch'
    software_version: '4.0.0'
    release_url: 'https://github.com/oliverjessner/PineFetch/releases/tag/v4.0.0'
    download_url: 'https://github.com/oliverjessner/PineFetch/releases/download/v4.0.0/PineFetch_4.0.0_aarch64_adhoc.dmg'
    software_help: 'https://github.com/oliverjessner/PineFetch/blob/v3.0.0/README.md'
    code_repository: 'https://github.com/oliverjessner/PineFetch'
    price: '0'
    price_currency: 'EUR'
    is_accessible_for_free: true
    feature_list:
        - 'yt-dlp video downloads with Best and Max 1080p presets, timestamp starts, and MP3 or Opus export'
        - 'Optional post captions and available original creator subtitle tracks saved beside downloads'
        - 'Local faster-whisper TXT transcripts with optional segment timestamps and video retention on macOS 14+'
        - 'AI Video Summary with Quick Summary and Key Takeaways from saved transcripts through Codex CLI'
        - 'Ask this Video transcript chat with follow-up questions, without generating a summary first'
        - 'Search local History by saved text, title, description or creator, with Source and Tag filters'
        - 'Local colored tags with saved content and creator account collections'
        - 'Keywords and source occurrences across saved transcripts, subtitles, captions and OCR text'
        - 'Creator account view with saved downloads, on-demand public Social Insights and profile browsing'
        - 'Local video OCR with searchable, timestamped frame results and text copying'
        - 'YouTube playlists and TXT import for YouTube, TikTok and Instagram links'
        - 'Persistent waiting queue with automatic or manual start and Queue again for interrupted jobs'
        - 'Clipboard Magic Import and local History with download, size and runtime totals'
        - 'Chrome Link Dump extension, local link API, and desktop-connected CLI for queue, History and statistics'
sections:
  - type: cards
    id: use-cases
    eyebrow: Who it is for
    heading: Keep sources you can search later.
    items:
      - title: Journalists and researchers
        text: Save a video source. Find a spoken phrase or visible text, then review the matching moment.
      - title: Creators and media collectors
        text: Save your own clips as video, audio or text. Group related items with tags and browse their creators.
  - type: columns
    id: features
    eyebrow: Features
    heading: Download, search and understand saved videos.
    items:
      - title: Video and audio
        title_id: video-title
        points:
          - Save supported yt-dlp links from YouTube, TikTok, Instagram and other platforms.
          - Choose Best or Max 1080p video, MP3 or Opus audio.
          - Use a supported link timestamp to start from that point.
      - title: Captions, subtitles and transcripts
        title_id: transcripts-title
        points:
          - <strong>Post captions:</strong> descriptions, optionally exported as <code>.caption.txt</code>.
          - <strong>Creator subtitles:</strong> available original tracks, with language selection and copying in Video Details.
          - <strong>Transcripts:</strong> local faster-whisper speech recognition on macOS 14+, with optional timestamps and video retention.
      - id: ai-video-summary
        title: AI Summary & Ask this Video
        title_id: ai-video-summary-title
        text: Open <strong>AI Video Summary</strong> in a saved video’s details to explore its transcript.
        points:
          - <strong>AI Summary:</strong> choose <strong>Analyze Video</strong> for a Quick Summary and Key Takeaways. Copy the result or regenerate it when needed.
          - <strong>Ask this Video:</strong> ask questions about what was said and follow up on the details. Start chatting without generating a summary first.
          - Reopen saved summaries and conversations alongside the video in your local History.
        paragraphs:
          - Requires a saved transcript, an installed and authenticated Codex CLI, and internet access. AI requests send transcript content to the service used by Codex when you analyze or send a question.
        media:
          - image: ai_summary
            alt: PineFetch AI Video Summary with an Ask this Video conversation beside Quick Summary and Key Takeaways
            caption: <strong>AI workspace.</strong> Ask questions about the transcript and read its summary in one view.
            label: Open full-size PineFetch AI Summary and Ask this Video screenshot
      - title: Playlists and a persistent queue
        title_id: queue-title
        points:
          - Add links, a YouTube playlist or a TXT list of YouTube, TikTok and Instagram links.
          - Choose Auto-start or start the queue yourself. Waiting jobs and settings survive restarts.
          - Use <strong>Queue again</strong> for interrupted jobs. Completed downloads are not automatically repeated.
          - Magic Import reads a supported clipboard link when you click the logo with an empty URL field.
      - title: Search your transcripts
        title_id: transcript-search-title
        text: In History, open <strong>Filters → Search in → Transcript</strong>. Enter the words you remember, then open a result to read or copy its text.
        paragraphs:
          - Combine searches with Source and Tag filters. History also shows download counts, recorded file sizes and runtime.
      - title: Tags for saved media
        title_id: tags-title
        text: Create colored tags and assign several to an item. Browse a tag’s saved content and creator accounts, or filter History by tag.
      - title: Keywords and text occurrences
        title_id: keywords-title
        text: Compare recurring words across transcripts, subtitles, captions and OCR. Filter by text source and follow a word to its saved occurrences.
      - id: account-view
        title: Creator accounts
        title_id: account-title
        points:
          - Choose <strong>View account</strong> in Video Details to see a creator’s saved downloads.
          - Open the profile or browse public videos to prepare another download.
          - Load available public Social Insights manually, then read the saved snapshot offline.
        paragraphs:
          - Online Social Insights require macOS 13.5+. Profiles and metrics depend on platform support and public availability.
        media:
          - image: account
            alt: PineFetch account view with a creator's saved downloads, public Social Insights, Open profile and Browse videos controls
            caption: <strong>Account view.</strong> Saved videos, available public metrics and profile browsing for one creator.
            label: Open full-size PineFetch account view screenshot
      - title: OCR analysis for saved videos
        title_id: ocr-title
        text: Open a saved video’s <strong>OCR Text</strong> tab. Apple Vision recognizes visible text locally on your Mac.
        points:
          - Search recognized text and inspect its timestamped frame.
          - Copy all text, remove repeated results or delete individual frame text.
          - Keep the video when downloading a transcript; OCR cannot run on TXT or audio alone.
        media:
          - image: ocr
            alt: PineFetch OCR Text tab with a video frame, timestamped recognized text, a search field and Copy All Text
            caption: <strong>OCR analysis.</strong> Search text recognized in video frames, review the matching image and copy the results.
            label: Open full-size PineFetch OCR analysis screenshot
  - type: gallery
    id: screenshots
    eyebrow: Inside the app
    heading: Your media and saved text in one place.
    items:
      - image: settings
        alt: PineFetch settings with post captions, thumbnail saving, transcription quality and download notifications
        caption: <strong>Settings.</strong> Post captions, thumbnails, transcription quality and notifications.
        label: Open full-size PineFetch settings screenshot
      - image: history
        alt: PineFetch History with Search in selection, a source filter, completed downloads and statistics
        caption: <strong>History.</strong> Search saved media and combine Source and Tag filters.
        label: Open full-size PineFetch history screenshot
      - image: more_data
        alt: PineFetch History Details with file metadata and Overview, Transcript and OCR Text tabs
        caption: <strong>History Details.</strong> File metadata, saved transcripts and the OCR Text workspace.
        label: Open full-size PineFetch history details screenshot
      - image: tags
        alt: PineFetch Tags workspace with colored tags and usage counts
        caption: <strong>Tags.</strong> Group saved media and browse associated content and accounts.
        label: Open full-size PineFetch Tags screenshot
      - image: keywords
        alt: PineFetch Keywords with recurring words and counts from saved text sources
        caption: <strong>Keywords.</strong> Compare recurring words and inspect their saved occurrences.
        label: Open full-size PineFetch Keywords screenshot
      - image: social_insights
        alt: PineFetch Social Insights showing a saved public metrics snapshot and manual refresh
        caption: <strong>Social Insights.</strong> Request public metrics and retain the snapshot locally.
        label: Open full-size PineFetch Social Insights screenshot
  - type: columns
    id: formats
    eyebrow: Inputs, outputs and limits
    heading: Know what each download keeps.
    items:
      - title: Bring links. Keep files and text.
        points:
          - <strong>Input:</strong> supported HTTP(S) video links, YouTube playlists and supported TXT lists.
          - <strong>Output:</strong> video, MP3, Opus or TXT transcripts, with optional caption files, subtitles and thumbnails.
          - <strong>Local library:</strong> source details, saved text, tags and requested insight snapshots.
      - title: Availability varies by source.
        points:
          - Downloads depend on yt-dlp, the platform and your access to the media.
          - TXT, Magic Import and Browser Import each have narrower rules than manual links.
          - Speech and OCR results can contain mistakes. Check the source before quoting.
        paragraphs:
          - <a href="https://github.com/oliverjessner/PineFetch/blob/v3.0.0/docs/COMPATIBILITY.md" target="_blank" rel="noopener noreferrer">Check supported links and caption behavior</a>.
  - type: cli
    id: cli
    eyebrow: CLI and automation
    heading: Queue downloads from your terminal.
    text: Add a link to the desktop queue, check your download history or pick a saved transcript to print in the terminal.
    terminal_title: PineFetch — downloads and transcripts
    commands:
      - PineFetch queue add --link 'https://youtu.be/VIDEO_ID' --preset mp3
      - PineFetch queue list
      - PineFetch history list
      - PineFetch stats
      - PineFetch history transcription --choose
    outputs:
      - [--preset, 'Choose video, audio or text']
      - [queue list, Show waiting downloads]
      - [history list, Read the latest 25 entries by default]
      - [--choose, Pick a transcript with the arrow keys]
    note: PineFetch starts the desktop app when needed and uses its saved queue settings.
    subheading: Before your first download
    points:
      - Homebrew installs the <code>PineFetch</code> command. For a DMG installation, see the shell alias in the CLI guide.
      - Install <code>yt-dlp</code> separately and choose your output folder in Settings.
      - Replace the example URL with your own link. If auto-start is off, click Start queue in the app.
    docs_url: https://github.com/oliverjessner/PineFetch/blob/main/docs/CLI.md
    docs_label: CLI setup, presets and commands
  - type: columns
    id: integrations
    eyebrow: Integrations
    heading: Send links from your browser or tools.
    items:
      - title: PineFetch Link Dump
        steps:
          - Install the <a href="https://github.com/oliverjessner/PineFetch-Link-Dump" target="_blank" rel="noopener noreferrer">Chrome extension</a>.
          - Enable <strong>Settings → Browser Import</strong> in PineFetch.
          - Generate a connection secret and pair the extension.
        paragraphs:
          - Send a supported link or collection to the queue, or export a TXT list. Browser Import accepts YouTube, TikTok, Instagram, Facebook, X and Reddit links.
          - The local Link Dump API also accepts links from scripts. The CLI uses a separate local connection and works with Link Dump disabled.
        media:
          - image: browser_import
            alt: PineFetch Browser Import with a running local Link Dump server and a connected extension
            caption: 'Browser Import: local server controls and paired extensions.'
            preview_only: true
          - image: web_browser
            alt: PineFetch Link Dump in Chrome with Send to PineFetch and Export TXT controls
            caption: Send the current link to PineFetch or export it as TXT.
            label: Open full-size PineFetch Link Dump browser screenshot
            full_file: web_browser.webp
  - type: columns
    id: privacy
    eyebrow: Privacy and local processing
    heading: Your library stays on your Mac.
    items:
      - title: Stored and processed locally
        points:
          - Downloaded files, History, saved text, tags, AI summaries, conversations and insight snapshots are stored on your computer.
          - faster-whisper transcribes locally. Apple Vision performs local video OCR.
          - Downloads and initial model setup need internet. Public profiles and Social Insights make network requests when you ask for them.
      - title: Optional YouTube browser access
        points:
          - No PineFetch account is required. A creator view is a saved profile, not a sign-in.
          - Use <strong>Settings → Browser → Connect Browser</strong> to opt in to fresh YouTube cookies. Disconnect turns this off.
          - PineFetch saves your browser choice, not cookie values. The check keeps cookie values out of its UI and log.
          - macOS may request Full Disk Access or Keychain permission.
    notes:
      - <strong>Optional AI:</strong> choosing Analyze Video or sending a question makes an online request through Codex with transcript content. Chat also sends your question and recent conversation context. Opening the AI tab reads saved results without starting generation.
      - <strong>Public access checked</strong> confirms public metadata access. YouTube sign-in and private, age-restricted or members-only access remain unverified. Cookies do not guarantee avoiding rate limits.
  - type: columns
    id: fit
    eyebrow: When PineFetch fits
    heading: A local media library, beyond a single download.
    items:
      - title: Choose it for a repeatable workflow.
        points:
          - Use a visual queue instead of preparing a command for every link.
          - Keep searchable text and creator context beside saved media.
          - Use the browser extension or CLI with the same desktop queue.
      - title: Check the boundaries first.
        points:
          - The published installer is for Apple Silicon Macs.
          - Online access and metrics depend on the source platform.
          - Recognition results need review; an insight snapshot is not continuous monitoring.
install:
    homebrew_text: The cask includes the CLI. Install yt-dlp separately with <code>brew install yt-dlp</code>.
faq_title_id: pinefetch-faq-title
faq_topics: Downloads, transcription, OCR and privacy.
faq_note: Made by <a href="https://oliverjessner.at/">Oliver Jessner</a>. Download only content you own or have permission to save, and follow platform terms.
faq:
    - question: 'Which Macs and macOS versions does PineFetch support?'
      answer: 'The current download is for Apple Silicon Macs. The app and downloads require macOS 11 or later. Local transcription requires macOS 14 or later; loading online Social Insights requires macOS 13.5 or later. The current release does not offer an Intel Mac, Windows or Linux installer.'
    - question: 'What do I need to install separately?'
      answer: 'Install yt-dlp separately. PineFetch bundles ffmpeg/ffprobe, Deno and its Python/Whisper runtime. A transcription model may need an initial internet download. If yt-dlp is not detected, set its executable path in Settings → Diagnostics. Optional AI summaries and chat also require an installed and authenticated Codex CLI.'
    - question: 'Are transcription and OCR processed locally?'
      answer: 'Yes. Speech recognition uses local faster-whisper; video OCR uses Apple Vision on your Mac. Downloads, initial model setup and requested public profile or Social Insights lookups need a network connection. AI summaries and chat are optional online requests through Codex. Saved media, text, AI results and insight snapshots remain available locally.'
    - question: 'How do AI Summary and Ask this Video work?'
      answer: 'Open a History item and select AI Video Summary. Choose Analyze Video to generate a Quick Summary and Key Takeaways, or use Ask this Video to ask questions and follow up on the saved transcript. Chat works without generating a summary first. Summaries and conversations stay with the video in your local History.'
    - question: 'What do the AI features need, and what is sent online?'
      answer: 'A saved transcript, an installed and authenticated Codex CLI, and an internet connection. PineFetch uses your existing Codex login; check Settings → Diagnostics → Codex CLI for setup. Analyze Video and sending a question send transcript content to the service used by Codex; chat also sends your question and recent conversation context. Opening the tab does not start generation. Saved summaries and conversations remain in the local PineFetch database.'
    - question: 'Do I need an account or browser cookies?'
      answer: 'No PineFetch account is needed. Optional browser authentication reads fresh cookies for YouTube requests. Public access checked confirms a public metadata check, not a verified YouTube sign-in or access to private, age-restricted or members-only videos. Platform restrictions and rate limits may still apply.'
    - question: 'What is the difference between captions, subtitles and transcripts?'
      answer: 'Post captions are the description supplied with a post. Creator subtitles are available original timed tracks. A transcript is speech recognized locally by PineFetch. OCR is separate: it recognizes text visible inside saved video frames.'
    - question: 'Can I use OCR after downloading only a transcript?'
      answer: 'OCR needs a readable local video file. Enable Keep video with transcript before downloading. If you only kept the TXT file, download again with that option enabled. Audio, images and transcript files cannot be analyzed as videos.'
    - question: 'How can I download several videos?'
      answer: 'Paste a YouTube playlist or import a TXT file of YouTube, TikTok and Instagram links. Waiting jobs, order and queue settings survive restarts. Interrupted jobs stay stopped until you choose Queue again; this does not promise resuming a partially downloaded file.'
    - question: 'Does the CLI work without the desktop app?'
      answer: 'No. Queue, History and statistics commands connect to PineFetch and start the desktop app when needed. Configure the output folder and yt-dlp first. CLI History is read-only and shows the latest 25 downloads or imports by default.'
---
