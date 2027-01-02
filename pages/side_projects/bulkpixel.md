---
layout: side_projects/app-landing
title: 'BulkPixel'
accent_color: '#22c55e'
permalink: '/bulkpixel/'
lang: en
appearance_preview: BulkPixel’s image queue and conversion settings
section_title_prefix: bulkpixel-
favicon: '/assets/images/side_projects/bulkpixel/logo_small.webp'
open_source: true
product_landing: true
description: 'BulkPixel is a free, open-source batch image converter for macOS that converts, resizes, and automates image processing locally on the Mac.'
meta_description: 'BulkPixel converts HEIC, TIFF, JPEG XL and website images to JPEG, PNG, WebP or AVIF on Mac. Free, open source, with presets, watched folders and a CLI.'
meta_title: 'BulkPixel – Free Batch Image Converter for Mac'
image: '/assets/images/side_projects/bulkpixel/mockups/dark/bulkpixel_1920.webp'
image_medium: '/assets/images/side_projects/bulkpixel/mockups/dark/bulkpixel_1200.webp'
hero:
    product: bulkpixel
    heading: Batch
    subheading: Image Converter
    lead: Convert and resize image batches on your Mac. Reuse presets, automate folders, or bring images from a website into the same local workflow.
    video_src: /assets/videos/side_projects/bulkpixel/BulkPixel.mp4
    video_poster: /assets/videos/side_projects/bulkpixel/BulkPixel-Cover.png
    video_poster_alt: 'BulkPixel’s green app icon in front of three landscape images. Convert images in bulk. Right on your Mac.'
    caption: One local workflow for image conversion, resizing, naming, and export.
    nav:
        - [Features, '#features']
        - [Compare, '#compare']
        - [Formats, '#formats']
        - [Integrations, '#integrations']
        - [Alternatives, '#comparison']
    facts:
        - [WebP + AVIF, Set export quality]
        - [Inspector, Check image metadata]
        - [Compare, Check quality and file size]
        - [CLI, Script batch exports]
    final_heading: One preset.
    final_subheading: A whole batch of images.
software_application:
    in_language: ['en', 'de']
    name: 'BulkPixel'
    description: 'BulkPixel is a free, open-source batch image converter for macOS that converts, resizes, and automates image processing locally on the Mac.'
    provider_id: 'oliver_jessner'
    application_category: 'UtilitiesApplication'
    operating_system: 'macOS 26+ on Apple Silicon'
    macos_minimum: '26'
    homebrew_command: 'brew install --cask oliverjessner/tap/bulkpixel'
    software_version: '4.1.0'
    download_url: 'https://github.com/oliverjessner/BulkPixel/releases/download/v4.1.0/BulkPixel_4.1.0_aarch64_adhoc.dmg'
    software_help: 'https://github.com/oliverjessner/BulkPixel/blob/v4.1.0/README.md'
    code_repository: 'https://github.com/oliverjessner/BulkPixel'
    price: '0'
    price_currency: 'EUR'
    is_accessible_for_free: true
    feature_list:
        - 'Batch image conversion and resizing on macOS'
        - 'JPEG, PNG, WebP, and AVIF export'
        - 'Compare export quality with a slider, synchronized side-by-side zoom, file sizes and structural similarity (SSIM)'
        - 'JPEG, PNG, WebP, AVIF, SVG, HEIC/HEIF, TIFF, GIF, JPEG XL, JPEG 2000, and ICO import'
        - 'Import images from public image and website URLs in the app and CLI'
        - 'Send browser images from Chrome, Chromium, Brave, and Edge'
        - 'Reusable conversion presets'
        - 'Watched Folders for automatic preset-based processing'
        - 'Local image processing without cloud uploads'
        - 'Command-line interface for scripted workflows'
        - 'Image Inspector for dimensions, color information, and metadata'
        - 'Prefix and postfix filename controls'
    release_url: 'https://github.com/oliverjessner/BulkPixel/releases/tag/v4.1.0'
sections:
  - type: cards
    id: use-cases
    soft: true
    eyebrow: Use cases
    heading: Built for repetitive image workflows
    text: Prepare image batches for publishing, products and creative work.
    items:
      - title: Bloggers and journalists
        description: Prepare article images and thumbnails in consistent formats and dimensions.
      - title: Developers
        description: Generate WebP or AVIF assets and use the BulkPixel CLI in local workflows.
      - title: Designers
        description: Create lightweight previews or multiple predefined exports using Presets.
      - title: Creators
        description: Process batches of screenshots, photos, or thumbnails without uploading them to an online service.
  - type: cards
    id: features
    eyebrow: Core workflow
    heading: Batch resize, convert and automate images
    text: BulkPixel combines a focused desktop interface with reusable automation and terminal access.
    items:
      - title: Batch conversion
        description: Preview a few images in <a href="#compare">Compare</a>, then export the batch with the same settings.
      - title: URL import
        description: Import public image URLs or discover images on a website. Track downloads, cancel or retry failures.
      - title: Batch resizing
        description: Set either width or height and preserve each image’s aspect ratio.
      - title: Presets
        description: Save complete export settings for recurring image workflows.
      - title: Watched Folders
        description: Process matching files automatically with assigned Presets.
      - title: HEIC and HEIF import
        description: Convert Apple image files to JPEG, PNG, WebP, or AVIF on macOS.
      - title: CLI
        description: Use the same conversion pipeline from scripts and terminal workflows.
      - title: Naming control
        description: Add an optional prefix or postfix before exporting a batch.
      - title: Image Inspector
        description: Review dimensions, format, color information, and embedded metadata.
  - type: feature
    id: compare
    soft: true
    eyebrow: Compare
    heading: See what compression changes
    text: Open Compare to see your image before and after compression at the final export dimensions. Drag the divider or zoom in on both images side by side.
    body: Try one quality setting across several images. Check the file sizes and, when available, the structural similarity (SSIM) score.
    compare_demo:
      before: /assets/images/side_projects/bulkpixel/compare/ui.png
      after: /assets/images/side_projects/bulkpixel/compare/ui.15.jpeg
      alt: Blue bars from a dashboard chart, shown before and after JPEG compression at quality 15
      before_size: 21.9 KB
      after_size: 62.6 KB
      caption: At JPEG quality 15, the blue bars lose their sharp edges. The full image still has an SSIM score of 0.9903.
    full_file: dark/compare.webp
    open_full: true
    label: Open the full-size BulkPixel Compare screenshot in a new tab
    alt: BulkPixel’s Compare slider over a red lobster, with a JPEG preview 28.6 KB larger than the input at quality 100
    caption: Choose <strong>Apply Settings</strong> to copy the format and quality back to Convert without exporting the batch.
  - type: feature
    id: presets
    eyebrow: Presets
    heading: Reuse complete image workflows with Presets
    text: Save format, size, quality, filename settings and output folder once. Reuse the preset in the app or CLI. A “Blog Header” preset can produce 1600 px WebP files in your chosen folder.
    caption: Save a complete conversion setup and select it again for recurring image batches.
    image: dark/presets
    alt: BulkPixel Presets interface with reusable image format, size, quality, naming, and output settings
    large: true
  - type: feature
    id: batch-conversion
    eyebrow: Batch conversion
    heading: Convert hundreds of images in one workflow
    text: BulkPixel applies one conversion setup to every image in the current batch.
    points:
      - Import multiple images with drag and drop, the macOS file picker, or “Add from URL”.
      - Choose JPEG, PNG, WebP, or AVIF as the shared output format.
      - Set a target width or height; BulkPixel preserves the aspect ratio automatically.
      - Adjust quality for JPEG, WebP, and AVIF exports.
      - Add an optional filename prefix or postfix.
      - Choose an output folder and export the complete batch together.
    caption: A focused starting point for batch image conversion on Mac.
    image: dark/bulkpixel_empty
    alt: Empty BulkPixel batch conversion workspace ready to import multiple images
    large: true
  - type: feature
    id: watched-folders
    eyebrow: Watched Folders
    heading: Automatically process images with Watched Folders
    text: BulkPixel can monitor a selected folder and apply saved Presets when matching files arrive while the app is running.
    steps:
      - Choose a folder.
      - Select the image formats to watch.
      - Assign one or more Presets.
      - Drop an image into the folder.
      - BulkPixel automatically processes the matching file.
    caption: Turn a local folder into an automatic, preset-based image workflow.
    reverse: true
    note: All listed input formats work with Watched Folders, including TIFF, GIF, JPEG XL, JPEG 2000 and ICO. The app must stay running; subfolders are not watched.
    image: dark/watched_folders_directory
    alt: BulkPixel Watched Folders interface for automatically processing new images with Presets
    large: true
  - type: story
    id: time-saved
    soft: true
    image: /assets/images/side_projects/bulkpixel/usage/saved_time.webp
    en:
      heading: How a few clicks saved me <strong>15 hours</strong>
      text: In under 6 months, I used BulkPixel’s Watched Folders and CLI to automatically convert over 3,600 images. I estimate it would’ve taken me 15 seconds per image by hand. That’s nearly two full workdays saved.
      alt: BulkPixel statistics showing 3,050 Watched Folder conversions and 679 CLI uses from June to December 2026.
    de:
      heading: Wie aus ein paar Klicks <strong>15 Stunden</strong> werden
      text: In knapp 6 Monaten habe ich mit den Watched Folders und der CLI von BulkPixel über 3.600 Bilder automatisch konvertiert. Bei geschätzten 15 Sekunden Handarbeit pro Bild habe ich mir damit fast zwei komplette Arbeitstage erspart.
      alt: BulkPixel-Statistik mit 3.050 Konvertierungen über Watched Folders und 679 CLI-Aufrufen von Juni bis Dezember 2026.
  - type: feature
    id: image-inspector
    eyebrow: Image Inspector
    heading: Inspect image details before export
    text: BulkPixel’s Image Inspector shows the dimensions, format, color information, embedded metadata, and privacy-relevant metadata fields for a loaded image without leaving the conversion workflow.
    caption: Review useful image properties next to the conversion controls.
    image: dark/image_inspector
    alt: BulkPixel Image Inspector showing dimensions, format, color information, and embedded metadata
    large: true
  - type: feature
    id: statistics
    eyebrow: Statistics
    heading: Review your local conversion history
    text: BulkPixel tracks conversion totals by format, input and output storage, saved space, processing time, CLI usage, Watched Folder conversions, and the local workflow timeline.
    caption: Conversion statistics stay available in the desktop app and CLI.
    soft: true
    image: dark/statistics
    alt: BulkPixel statistics panel showing conversions, storage savings, processing time, and timeline
    large: true
  - type: formats
    id: formats
    eyebrow: Formats
    heading: 'Image formats: import, export and limits'
    text: The desktop app and CLI support the same formats. Every input format below can also trigger a Watched Folder rule.
    note: JPEG, WebP, and AVIF exports use the selected quality setting. PNG exports use lossless compression.
    docs_url: https://github.com/oliverjessner/BulkPixel/blob/v3.2.0/docs/FORMATS.md
    docs_label: Read format-specific behavior
    points:
      - Animated GIF and JPEG XL files become still images of the first frame.
      - Multipage TIFF files export the first page.
      - PNG, WebP and AVIF preserve transparency. JPEG places transparent areas on white.
      - PNG preserves decoded 16-bit channels, including after resizing.
      - SVG is rasterized. RAW files and PDF documents are not supported inputs.
    columns:
      - Format
      - Import
      - Export
    rows:
      - - JPEG / JPG
        - Yes
        - Yes
      - - PNG
        - Yes
        - Yes
      - - WebP
        - Yes
        - Yes
      - - AVIF
        - Yes
        - Yes
      - - SVG
        - Yes
        - No
      - - HEIC / HEIF
        - Yes
        - No
      - - TIFF
        - Yes
        - No
      - - GIF
        - Yes
        - No
      - - JPEG XL / JXL
        - Yes
        - No
      - - JPEG 2000 / JP2
        - Yes
        - No
      - - ICO
        - Yes
        - No
  - type: overview
    id: heic-converter
    title_id: bulkpixel-heic-title
    eyebrow: HEIC and HEIF
    heading: Convert HEIC images on Mac
    lead: BulkPixel imports HEIC and HEIF images directly on macOS and converts them to JPEG, PNG, WebP, or AVIF.
    paragraphs:
      - The native macOS decoder applies image orientation and converts color profiles such as Display P3 to sRGB.
      - HDR sources use the SDR-compatible base image for SDR output.
  - type: cli
    id: cli
    eyebrow: CLI and automation
    heading: Convert image batches from your terminal.
    text: Resize a batch of images, reuse a preset from the desktop app and check how much space your exports saved.
    terminal_title: BulkPixel — batch exports
    commands:
      - bulkpixel convert --input a.jpg b.png --output-dir exports --width 1200
      - bulkpixel presets list
      - bulkpixel convert --preset "Blog Header" --input cover.png
      - bulkpixel watched-folders list
      - bulkpixel stats
    outputs:
      - [--input, Convert several files at once]
      - [--url, Import images from a public URL]
      - [--preset, Reuse saved export settings]
      - [stats, Compare input and output sizes]
    note: BulkPixel keeps existing files unless you pass --overwrite.
    subheading: Use your own files and presets
    points:
      - Homebrew installs the <code>bulkpixel</code> command with the app.
      - Replace the example filenames with your own. The first command exports 1200 px wide WebP images to the <code>exports</code> folder.
      - Replace “Blog Header” with a name from <code>bulkpixel presets list</code>. The preset sets the format, size and output folder.
    docs_url: https://github.com/oliverjessner/BulkPixel/blob/main/docs/CLI.md
    docs_label: CLI setup and all commands
  - type: cards
    id: integrations
    eyebrow: Integrations
    heading: Import images from websites and your browser
    text: Bring remote images into the same queue as your local files.
    items:
      - title: Import a website’s images
        text: Choose Add from URL and paste an image or website URL. Import Images downloads discovered images into the queue.
        points:
          - Supports public HTTP/HTTPS pages and image URLs.
          - Website discovery reads HTML; it does not run JavaScript or scan external stylesheets.
          - 'Default limit: 50 MB per image, configurable from 1–200 MB.'
        docs_label: Website import and limits
        docs_url: https://github.com/oliverjessner/BulkPixel/blob/v3.2.0/docs/CLI.md#import-from-urls
      - title: Send to BulkPixel from your browser
        text: Right-click an image in Chrome, Chromium, Brave or Edge on macOS. Send to BulkPixel opens the app and adds that image.
        points:
          - The extension is bundled with the app; load it manually in your browser.
          - Follow the setup guide to connect each browser once.
          - Only the clicked image is imported, not the whole page.
        docs_label: Set up the browser extension
        docs_url: https://github.com/oliverjessner/BulkPixel/blob/v3.2.0/docs/BROWSER.md
  - type: overview
    id: privacy
    eyebrow: Local-first
    heading: Your images stay on your Mac
    lead: Local files can be converted offline. No conversion account or cloud upload is required.
    points:
      - Conversion, presets, Watched Folders and statistics run locally.
      - URL imports need internet access. Images download directly from their host; conversion stays on your Mac.
      - The browser extension sends the selected image URL to BulkPixel. It does not send cookies, browsing history or page content.
      - Images requiring browser login cookies are not supported. Save them locally and import the files instead.
  - type: comparison
    id: comparison
    eyebrow: Comparison
    heading: BulkPixel vs. Converseen vs. ImgConverter
    text: Choose by your operating system, output formats and workflow.
    source_note: Documentation checked on 9 November 2026. Codec availability can depend on installed packages.
    sources:
      - label: BulkPixel v3.2.0 formats and CLI
        url: https://github.com/oliverjessner/BulkPixel/blob/v3.2.0/docs/CLI.md
      - label: Converseen documentation
        url: https://github.com/Faster3ck/Converseen/blob/main/README.md
      - label: ImgConverter documentation
        url: https://github.com/SysAdminDoc/ImgConverter/blob/master/README.md
    fit:
      - 'Choose BulkPixel for repeated image exports on a Mac: convert, resize, name and automate.'
      - Need RAW development, animated output, or detailed pixel editing? Choose a tool built for that task.
      - Image Inspector reads available metadata. That does not promise that every source tag is copied to an export. Check the format notes for color and bit-depth behavior.
    columns:
      - Feature
      - BulkPixel
      - Converseen
      - ImgConverter
    rows:
      - - Platforms
        - macOS 26+; current download for Apple Silicon
        - Windows, Linux, macOS, FreeBSD
        - Windows, macOS, Linux
      - - Batch workflow
        - Desktop app, CLI, presets and Watched Folders
        - Desktop conversion, resizing, rotation and flipping
        - GUI, CLI, presets and watch mode
      - - Format coverage
        - 11 input format families; JPEG, PNG, WebP and AVIF export
        - 100+ image formats through ImageMagick; check installed codecs
        - JPEG, PNG, WebP, AVIF and TIFF export; JPEG XL with optional plugin
      - - Open-source license
        - MIT
        - GPL-3.0-or-later
        - MIT
    soft: true
    fit_heading: Which workflow fits?
install:
    legacy_id: cta
    title_id: bulkpixel-cta-title
faq_topics: Formats, export previews, privacy, installation and file safety.
faq:
    - question: 'Is BulkPixel free?'
      answer: 'Yes. BulkPixel is free and open source under the MIT license.'
    - question: 'Does BulkPixel work offline?'
      answer: 'Yes. Local files can be converted offline. Importing images from URLs requires an internet connection; conversion still runs locally on your Mac without uploading images to a conversion service.'
    - question: 'Can BulkPixel import images from URLs?'
      answer: 'Yes. Add from URL accepts public image and website URLs, one per line. Cmd+V outside a text field opens the dialog with clipboard URLs. Click Import Images to start. The CLI supports --url. Images requiring login cookies are not supported.'
    - question: 'Which image formats does BulkPixel support?'
      answer: 'Import JPEG, PNG, WebP, AVIF, SVG, HEIC/HEIF, TIFF, GIF, JPEG XL, JPEG 2000 and ICO. Export JPEG, PNG, WebP and AVIF. The app, CLI and Watched Folders share this support.'
    - question: 'Can BulkPixel keep animation or every TIFF page?'
      answer: 'No. Animated GIF and JPEG XL files export the first frame as a still image. Multipage TIFF files export the first page. Choose PNG, WebP or AVIF to preserve transparency; JPEG uses a white background.'
    - question: 'Can BulkPixel convert HEIC images?'
      answer: 'Yes. BulkPixel can import HEIC and HEIF images on macOS and convert them to JPEG, PNG, WebP, or AVIF.'
    - question: 'Can BulkPixel convert ICO files?'
      answer: 'Yes. BulkPixel imports ICO files and converts them to JPEG, PNG, WebP, or AVIF in the desktop app, CLI, and Watched Folders. For icons containing multiple images, it selects the highest color depth, then the largest dimensions at that depth, and converts one image per file.'
    - question: 'Can BulkPixel convert multiple images at once?'
      answer: 'Yes. BulkPixel is designed for batch image conversion and applies the selected output settings to every image in the batch.'
    - question: 'Can I try different export settings without saving files?'
      answer: 'Yes. Open [Compare](#compare) in the desktop app to preview JPEG, WebP, AVIF or lossless PNG. With Custom or a single preset selected, Apply Settings updates the format and applicable quality in Convert. Your saved presets stay unchanged. BulkPixel only writes files when you export.'
    - question: 'Can BulkPixel resize multiple images?'
      answer: 'Yes. You can define either a target width or height, and BulkPixel automatically preserves the aspect ratio.'
    - question: 'Can BulkPixel automatically convert new images in a folder?'
      answer: 'Yes. Watched Folders can apply saved Presets automatically when matching files are added while BulkPixel is running.'
    - question: 'Does BulkPixel have a command-line interface?'
      answer: 'Yes. BulkPixel includes a `bulkpixel` CLI for conversions, Presets, Watched Folders, and statistics.'
    - question: 'Will BulkPixel overwrite my original images?'
      answer: 'Exports go to your selected output folder. The desktop app adds numbered suffixes for filename collisions. The CLI refuses existing output files unless you explicitly pass `--overwrite`. Keep exports in a separate folder when you want originals and results side by side.'
    - question: 'What happens when a Watched Folder output already exists?'
      answer: 'By default, BulkPixel keeps the existing file and numbers the new output. Each rule can explicitly enable overwriting. Watched Folders work while the desktop app is running and do not watch subfolders.'
    - question: 'How do I send an image from my browser?'
      answer: 'Load the bundled extension and connect it using the browser setup guide. Then right-click an image and choose Send to BulkPixel. Chrome, Chromium, Brave and Edge on macOS are supported; the extension is not automatically installed from a browser store.'
    - question: 'Which Macs and macOS versions does the current download support?'
      answer: 'The current download requires macOS 26 or later and Apple Silicon, starting with M1. It is not an Intel or universal Mac package.'
    - question: 'Does BulkPixel work on Windows or Linux?'
      answer: 'No. BulkPixel currently targets macOS.'
launch_badges:
    - name: 'PeerPush'
      href: 'https://peerpush.com/p/bulkpixel'
      image: 'https://peerpush.com/p/bulkpixel/badge.png'
      alt: 'BulkPixel on PeerPush'
    - name: 'EarlyHunt'
      href: 'https://earlyhunt.com/project/bulkpixel'
      image: 'https://earlyhunt.com/badges/earlyhunt-badge-light.svg'
      alt: 'Featured on EarlyHunt'
    - name: 'OpenHunts Club'
      href: 'https://openhunts.com'
      image: 'https://cdn.openhunts.com/badges/club.webp'
      alt: 'OpenHunts Club Member'
      title: 'OpenHunts Club'
    - name: 'Aura++'
      href: 'https://auraplusplus.com/projects/bulkpixel-batch-image-converter-resizer'
      image: 'https://auraplusplus.com/images/badges/featured-on-dark.svg'
      alt: 'Featured on Aura++'
      title: 'View this project on Aura++'
---
