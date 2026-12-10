/** Resolve editorial annotations against the existing publication registry. */
export function buildJournalismTopic(config, publications) {
  const validLink = value => {
    if (typeof value !== 'string' || value.trim() !== value) return false;
    if (/^\/(?!\/)[^\s<>]*$/.test(value)) return true;
    try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password; }
    catch { return false; }
  };
  const seen = new Set();
  const research = (config?.research || []).map(annotation => {
    const key = `${annotation.source}:${annotation.id}`;
    if (seen.has(key)) throw new Error(`Duplicate topic publication: ${key}`);
    seen.add(key);
    const record = publications[annotation.source]?.find(record => String(record.id) === String(annotation.id));
    if (!record?.title || !validLink(record.link) || !/^\d{4}-\d{2}-\d{2}$/.test(record.date || '')) {
      throw new Error(`Missing or incomplete topic publication: ${key}`);
    }
    const publisher = publications.publications?.find(publisher => publisher.key === annotation.source);
    return {
      ...annotation,
      title: record.title,
      url: record.link,
      date: record.date,
      image: record.image || record.thumbnail || '',
      publisher: publisher?.title || annotation.source,
      materials: (annotation.materials || []).filter(material => material.label?.trim() && material.kind?.trim() && validLink(material.url)),
    };
  }).sort((a, b) => b.date.localeCompare(a.date));
  // Eleventy probes computed dependencies with sparse array proxies.
  return { research, dataMaterials: research.find(article => article?.anchor === 'ki-kennzeichnung')?.materials || [] };
}
