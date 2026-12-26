import { archivePosts, buildNewsroom, chronologicalPosts, presentPost } from './blog-newsroom.js';

export function articleArchive(kind) {
  const base = `/${kind}/`;
  const pagePath = page => page === 1 ? base : `${base}page/${page}/`;
  const size = 24;
  return {
    archiveKind: kind,
    pagination: {
      data: 'collections.posts',
      size,
      alias: 'eleventyPagePosts',
      before: items => archivePosts(items, kind),
    },
    permalink: data => `${pagePath(data.pagination.pageNumber + 1)}index.html`,
    eleventyComputed: {
      newsroom: buildNewsroom,
      page: {
        pagefind_exclude: data => data.pagination.pageNumber > 0,
      },
      paginator(data) {
        const page = data.pagination.pageNumber + 1;
        const totalPages = data.pagination.pages.length;
        // Keep the schema ItemList chronological even for a hand-picked lead.
        const posts = chronologicalPosts(data.eleventyPagePosts).map(item => presentPost(item, data.blog?.newsroom?.sections));
        return {
          base, page, posts,
          per_page: size,
          total_pages: totalPages,
          total_posts: data.pagination.pages.reduce((total, items) => total + items.length, 0),
          previous_page: page > 1 ? page - 1 : null,
          previous_page_path: page > 1 ? pagePath(page - 1) : null,
          next_page: page < totalPages ? page + 1 : null,
          next_page_path: page < totalPages ? pagePath(page + 1) : null,
        };
      },
    },
  };
}
