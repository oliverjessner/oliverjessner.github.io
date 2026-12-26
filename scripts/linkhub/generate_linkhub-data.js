import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chalk from 'chalk';
import { postUrl } from '../plugins/blog-newsroom.js';
import { publishedArticleSources, readArticleSource } from '../plugins/article-sources.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const linkhubDataPath = path.join(__dirname, 'linkhub-data.json');
const zeitLinksPath = path.join(__dirname, '..', '..', '_data', 'publications', 'zeit.json');
const golemLinksPath = path.join(__dirname, '..', '..', '_data', 'publications', 'golem.json');
const ignLinksPath = path.join(__dirname, '..', '..', '_data', 'publications', 'ign.json');
const socialMediaLinksPath = path.join(__dirname, '..', '..', '_data', 'data', 'social.json');
const partnersPath = path.join(__dirname, '..', '..', '_data', 'data', 'partners.json');
const exceptions = Object.freeze({
    journalism: ['t3n'],
    socialMedia: ['LinkHub'],
});

function readJson(filePath) {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function parseDate(value) {
    if (!value) {
        return 0;
    }

    const normalizedValue = value.replace(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) ([+-]\d{4})$/, '$1T$2$3');
    const timestamp = Date.parse(normalizedValue);

    return Number.isNaN(timestamp) ? 0 : timestamp;
}

function toLinkhubImage(partner) {
    const fileName = path.basename(partner.image || '');
    return fileName.replace(/\.(png|jpe?g)$/i, '.webp').replace('gamestar_tech', 'gamestartech');
}

function getNewestArticle(filePath) {
    return readJson(filePath).sort(function (a, b) {
        return new Date(b.date) - new Date(a.date);
    })[0];
}

function getNewestPost(postFile, siteUrl) {
    const newestPost = postFile ? readArticleSource(postFile) : publishedArticleSources()
        .map(item => ({ ...item, timestamp: parseDate(item.data.date) || parseDate(path.basename(item.inputPath).slice(0, 10)) }))
        .sort((a, b) => b.timestamp - a.timestamp)[0];

    return {
        title: newestPost.data.title,
        imgSrc: 'oj.webp',
        url: `${siteUrl.replace(/\/$/, '')}${postUrl(newestPost)}`,
        description: newestPost.data.editorial_type === 'tutorial' ? 'Tutorial' : 'Blog',
    };
}

function getLinkPresentation(links) {
    return new Map(links.map(({ url, label, description }) => [url, { label, description }]));
}

function generateJournalismLinks(linkHubData, partners) {
    const presentation = getLinkPresentation(linkHubData.journalism.links);
    const validPartner = partners
        .filter(function (partner) {
            return partner.type === 'media_outlet' && !exceptions.journalism.includes(partner.title);
        })
        .map(function (partner) {
            return {
                title: partner.altTitle,
                url: partner.url,
                imgSrc: toLinkhubImage(partner),
                ...presentation.get(partner.url),
            };
        });

    linkHubData.journalism.links = validPartner;
}

function generateSocialMediaLinks(linkHubData, socialMediaLinks) {
    const presentation = getLinkPresentation(linkHubData.socialLinks.links);
    const validSocials = socialMediaLinks.filter(e => !exceptions.socialMedia.includes(e.title));

    linkHubData.socialLinks.links = validSocials.map(social => ({ ...social, ...presentation.get(social.url) }));
}

function generateNews(linkHubData, { postFile, siteUrl }) {
    const newestZeitArticle = getNewestArticle(zeitLinksPath);
    const newestGolemArticle = getNewestArticle(golemLinksPath);
    const newestIgnArticle = getNewestArticle(ignLinksPath);
    const newestPost = getNewestPost(postFile, siteUrl);

    const pinnedLinks = linkHubData.aktuellesLinks.links.filter(link => link.pinned);
    linkHubData.aktuellesLinks.links = [
        ...pinnedLinks,
        {
            rubberband: true,
            title: newestZeitArticle.title,
            imgSrc: 'diezeit.webp',
            url: newestZeitArticle.link,
            description: 'DIE ZEIT',
        },
        {
            rubberband: true,
            title: newestGolemArticle.title,
            imgSrc: 'golem.webp',
            url: newestGolemArticle.link,
            description: 'Golem.de',
        },
        {
            rubberband: true,
            title: newestIgnArticle.title,
            imgSrc: 'ign.webp',
            url: newestIgnArticle.link,
            description: 'IGN',
        },
        newestPost,
    ];
}

export default function generateLinkhubData({ postFile, siteUrl = 'https://oliverjessner.at' } = {}) {
    const linkHubData = readJson(linkhubDataPath);
    const partners = readJson(partnersPath);
    const socialMediaLinks = readJson(socialMediaLinksPath);

    generateNews(linkHubData, { postFile, siteUrl });
    generateSocialMediaLinks(linkHubData, socialMediaLinks);
    generateJournalismLinks(linkHubData, partners);
    fs.writeFileSync(linkhubDataPath, `${JSON.stringify(linkHubData, null, 4)}\n`, 'utf8');

    console.log(chalk.green('LinkHub data generated successfully.'));
    console.log(chalk.green('News Links:'));
    linkHubData.aktuellesLinks.links.map(link => console.log(chalk.blue(link.description), ': ', link.title));
    console.log();
    console.log(
        chalk.green('Journalism Links:'),
        '\n',
        linkHubData.journalism.links.map(link => link.title).join(', '),
    );
    console.log();
    console.log(
        chalk.green('Social Media Links:'),
        '\n',
        linkHubData.socialLinks.links.map(link => link.title).join(', '),
    );
    console.log(chalk.green('------------------------------'));
    return linkHubData;
}
