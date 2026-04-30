import axios from 'axios';
import { SearchParams, DOIResult, AuthorResult } from '../types';

// Create axios instance with 5 second timeout
const apiClient = axios.create({
  timeout: 5000 // 5 seconds
});

const DATACITE_BASE_URL = 'https://api.datacite.org';
const CROSSREF_BASE_URL = 'https://api.crossref.org';
const OPENALEX_BASE_URL = 'https://api.openalex.org';
const S2_BASE_URL = 'https://api.semanticscholar.org/graph/v1';

export const semanticScholarService = {
  getDetails: async (doi: string) => {
    try {
      const response = await apiClient.get(`${S2_BASE_URL}/paper/DOI:${doi}`, {
        params: {
          fields: 'title,authors,year,citationCount,abstract,tldr,url,venue'
        }
      });
      return response.data;
    } catch (e) {
      console.error('Semantic Scholar API Error:', e);
      return null;
    }
  }
};

export const dataCiteService = {
  search: async (params: SearchParams) => {
    try {
      const response = await apiClient.get(`${DATACITE_BASE_URL}/dois`, {
        params: {
          query: params.query,
          'resource-type-id': params.resourceType === 'all' ? undefined : params.resourceType,
          year: params.year || undefined,
          publisher: params.publisher || undefined,
          'page[number]': params.page || 1,
          'page[size]': 100,
        },
      });
      return {
        data: response.data.data.map((item: any) => ({ ...item, sourceType: 'datacite' })) as DOIResult[],
        meta: response.data.meta,
      };
    } catch (error) {
      console.error('DataCite API Error:', error);
      return { data: [], meta: {} };
    }
  },

  getDetails: async (doi: string) => {
    try {
      const response = await apiClient.get(`${DATACITE_BASE_URL}/dois/${doi}`);
      return { ...response.data.data, sourceType: 'datacite' } as DOIResult;
    } catch (error) {
      console.error('DataCite Detail API Error:', error);
      throw error;
    }
  },
};

export const crossrefService = {
  search: async (params: SearchParams) => {
    try {
      const response = await apiClient.get(`${CROSSREF_BASE_URL}/works`, {
        params: {
          query: params.query,
          rows: 100,
          select: 'DOI,title,author,publisher,issued,subject,references-count,container-title',
        },
      });
      const items = response.data.message.items.map((item: any): DOIResult => ({
        id: item.DOI,
        type: 'dois',
        sourceType: 'crossref',
        attributes: {
          doi: item.DOI,
          titles: item.title ? [{ title: item.title[0] }] : [],
          creators: item.author ? item.author.map((a: any) => ({ name: `${a.given || ''} ${a.family || ''}`.trim() })) : [],
          publisher: item.publisher,
          publicationYear: item.issued?.['date-parts']?.[0]?.[0] || 0,
          subjects: item.subject ? item.subject.map((s: string) => ({ subject: s })) : [],
          citationCount: item['reference-count'],
          journal: item['container-title']?.[0],
          types: { resourceTypeGeneral: 'Text' },
          url: `https://doi.org/${item.DOI}`,
          source: 'crossref'
        }
      }));
      return {
        data: items,
        meta: { total: response.data.message['total-results'] }
      };
    } catch (error) {
      console.error('Crossref API Error:', error);
      return { data: [], meta: {} };
    }
  }
};

export const openAlexService = {
  search: async (params: SearchParams) => {
    try {
      const response = await apiClient.get(`${OPENALEX_BASE_URL}/works`, {
        params: {
          search: params.query,
          per_page: 100,
        },
      });
      const items = response.data.results.map((item: any): DOIResult => ({
        id: item.id.replace('https://openalex.org/', ''),
        type: 'dois',
        sourceType: 'openalex',
        attributes: {
          doi: item.doi ? item.doi.replace('https://doi.org/', '') : '',
          titles: [{ title: item.title }],
          creators: item.authorships ? item.authorships.map((a: any) => ({ name: a.author.display_name })) : [],
          publisher: item.primary_location?.source?.publisher,
          publicationYear: item.publication_year,
          citationCount: item.cited_by_count,
          journal: item.primary_location?.source?.display_name,
          types: { resourceTypeGeneral: 'Text' },
          url: item.doi || item.id,
          source: 'openalex'
        }
      }));
       return {
        data: items,
        meta: { total: response.data.meta.count }
      };
    } catch (error) {
       console.error('OpenAlex API Error:', error);
       return { data: [], meta: {} };
    }
  },

  searchAuthors: async (query: string): Promise<{ data: AuthorResult[], meta: any }> => {
    try {
      const response = await apiClient.get(`${OPENALEX_BASE_URL}/authors`, {
        params: {
          search: query,
          per_page: 100
        }
      });
      const data = response.data.results.map((a: any): AuthorResult => ({
        id: a.id.replace('https://openalex.org/', ''),
        name: a.display_name,
        display_name: a.display_name,
        orcid: a.orcid,
        works_count: a.works_count,
        cited_by_count: a.cited_by_count,
        last_known_institution: a.last_known_institution,
        summaryStats: {
          h_index: a.summary_stats?.h_index || 0,
          i10_index: a.summary_stats?.i10_index || 0
        },
        x_concepts: a.x_concepts,
        source: 'openalex'
      }));
      return { data, meta: response.data.meta };
    } catch (error) {
      console.error('OpenAlex Author Search Error:', error);
      return { data: [], meta: {} };
    }
  },

  getAuthorDetails: async (id: string): Promise<AuthorResult | null> => {
    try {
      const response = await apiClient.get(`${OPENALEX_BASE_URL}/authors/${id}`);
      const a = response.data;
      return {
        id: a.id.replace('https://openalex.org/', ''),
        name: a.display_name,
        display_name: a.display_name,
        orcid: a.orcid,
        works_count: a.works_count,
        cited_by_count: a.cited_by_count,
        last_known_institution: a.last_known_institution,
        counts_by_year: a.counts_by_year,
        affiliations: a.affiliations,
        summaryStats: {
          h_index: a.summary_stats?.h_index || 0,
          i10_index: a.summary_stats?.i10_index || 0
        },
        x_concepts: a.x_concepts,
        source: 'openalex'
      };
    } catch (error) {
      console.error('OpenAlex Author Detail Error:', error);
      return null;
    }
  },

  getAuthorWorks: async (authorId: string): Promise<DOIResult[]> => {
    try {
      const response = await apiClient.get(`${OPENALEX_BASE_URL}/works`, {
        params: {
          filter: `author.id:${authorId}`,
          sort: 'cited_by_count:desc',
          per_page: 250
        }
      });
      
      return response.data.results.map((w: any): DOIResult => ({
        id: w.id.replace('https://openalex.org/', ''),
        type: 'dois',
        sourceType: 'openalex',
        attributes: {
          doi: w.doi?.replace('https://doi.org/', '') || '',
          titles: [{ title: w.display_name }],
          creators: w.authorships?.map((a: any) => ({ name: a.author.display_name })) || [],
          publisher: w.primary_location?.source?.display_name || 'Unknown',
          publicationYear: w.publication_year,
          citationCount: w.cited_by_count,
          descriptions: w.abstract_inverted_index ? [{ description: 'Abstract available' }] : [],
          url: w.doi || w.id,
          types: { resourceTypeGeneral: 'JournalArticle' },
          source: 'openalex'
        }
      }));
    } catch (error) {
      console.error('OpenAlex Author Works Error:', error);
      return [];
    }
  }
}

export const arxivService = {
  search: async (params: SearchParams) => {
    try {
      const response = await apiClient.get(`https://export.arxiv.org/api/query`, {
        params: {
          search_query: `all:${params.query || 'physics'}`,
          start: 0,
          max_results: 100,
        },
      });
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(response.data, "text/xml");
      const entries = Array.from(xmlDoc.getElementsByTagName("entry"));
      
      const items = entries.map((entry: any): DOIResult => {
        const idFull = entry.getElementsByTagName("id")[0]?.textContent || '';
        const title = entry.getElementsByTagName("title")[0]?.textContent || '';
        const summary = entry.getElementsByTagName("summary")[0]?.textContent || '';
        const authors = Array.from(entry.getElementsByTagName("author")).map((a: any) => ({
          name: a.getElementsByTagName("name")[0]?.textContent || ''
        }));
        const publishedDate = entry.getElementsByTagName("published")[0]?.textContent || '';
        const year = publishedDate ? new Date(publishedDate).getFullYear() : 0;
        const doiNode = entry.getElementsByTagName("arxiv:doi")[0];
        const doi = doiNode ? doiNode.textContent : '';

        return {
          id: idFull.replace('http://arxiv.org/abs/', ''),
          type: 'dois',
          sourceType: 'arxiv',
          attributes: {
            doi: doi || '',
            titles: [{ title: title.replace(/\n\s*/g, ' ').trim() }],
            creators: authors,
            publisher: 'arXiv',
            publicationYear: year,
            descriptions: [{description: summary.replace(/\n\s*/g, ' ').trim()}],
            journal: 'arXiv preprint',
            types: { resourceTypeGeneral: 'Preprint' },
            url: idFull,
            source: 'arxiv'
          }
        };
      });

      const totalResultsNode = xmlDoc.getElementsByTagName("opensearch:totalResults")[0];
      const total = totalResultsNode ? parseInt(totalResultsNode.textContent || '0', 10) : 0;

      return {
        data: items,
        meta: { total }
      };
    } catch (error) {
      console.error('arXiv API Error:', error);
      return { data: [], meta: {} };
    }
  }
};

// Helper function to deduplicate papers
const deduplicatePapers = (papers: DOIResult[]): DOIResult[] => {
  const seen = new Map<string, DOIResult>();
  
  papers.forEach(paper => {
    // Try to find unique identifier: DOI first, then title
    let uniqueKey = '';
    
    if (paper.attributes.doi && paper.attributes.doi.trim()) {
      uniqueKey = `doi:${paper.attributes.doi.toLowerCase().trim()}`;
    } else if (paper.attributes.titles && paper.attributes.titles.length > 0) {
      // Normalize title for comparison
      const normalizedTitle = paper.attributes.titles[0].title
        .toLowerCase()
        .trim()
        .replace(/\s+/g, ' ')
        .replace(/[^\w\s]/g, '');
      uniqueKey = `title:${normalizedTitle}`;
    } else {
      // Fallback to full ID if no DOI or title
      uniqueKey = `id:${paper.id}`;
    }
    
    // Keep first occurrence of each unique paper
    if (!seen.has(uniqueKey)) {
      seen.set(uniqueKey, paper);
    }
  });
  
  return Array.from(seen.values());
};

export const multiSearchService = {
  search: async (params: SearchParams) => {
    if (params.source === 'datacite') {
      return await dataCiteService.search(params);
    } else if (params.source === 'crossref') {
      return await crossrefService.search(params);
    } else if (params.source === 'openalex') {
      return await openAlexService.search(params);
    } else if (params.source === 'arxiv') {
      return await arxivService.search(params);
    } else {
      const [dataciteRes, crossrefRes, openAlexRes, arxivRes] = await Promise.all([
        dataCiteService.search(params),
        crossrefService.search(params),
        openAlexService.search(params),
        arxivService.search(params)
      ]);

      const maxLen = Math.max(dataciteRes.data.length, crossrefRes.data.length, openAlexRes.data.length, arxivRes.data.length);
      const combinedData: DOIResult[] = [];
      for (let i = 0; i < maxLen; i++) {
        if (openAlexRes.data[i]) combinedData.push(openAlexRes.data[i]);
        if (crossrefRes.data[i]) combinedData.push(crossrefRes.data[i]);
        if (arxivRes.data[i]) combinedData.push(arxivRes.data[i]);
        if (dataciteRes.data[i]) combinedData.push(dataciteRes.data[i]);
      }
      
      // Deduplicate papers before returning
      const uniquePapers = deduplicatePapers(combinedData);
      
      return {
        data: uniquePapers,
        meta: { total: uniquePapers.length }
      };
    }
  },

  resolveDOI: async (doi: string): Promise<DOIResult | null> => {
    // 1. Try Crossref (Most common for papers)
    try {
      const cr = await crossrefService.search({ query: doi });
      const match = cr.data.find(d => d.attributes.doi === doi || d.id === doi);
      if (match) return match;
    } catch (e) {}

    // 2. Try DataCite (Datasets, Zenodo, etc)
    try {
      const dc = await dataCiteService.getDetails(doi);
      if (dc) return dc;
    } catch (e) {}

    // 3. Try OpenAlex (Good for indexing everything)
    try {
      const oa = await openAlexService.search({ query: doi });
      const match = oa.data.find(d => d.attributes.doi === doi || d.id === doi);
      if (match) return match;
    } catch (e) {}

    // 4. Try Semantic Scholar
    try {
      const s2 = await semanticScholarService.getDetails(doi);
      if (s2) {
        return {
          id: s2.paperId,
          type: 'dois',
          sourceType: 'openalex', // Map to similar structure
          attributes: {
            doi: doi,
            titles: [{ title: s2.title }],
            creators: s2.authors?.map((a: any) => ({ name: a.name })) || [],
            publisher: s2.venue,
            publicationYear: s2.year,
            citationCount: s2.citationCount,
            descriptions: s2.tldr ? [{ description: s2.tldr.text }] : (s2.abstract ? [{ description: s2.abstract }] : []),
            url: s2.url,
            types: { resourceTypeGeneral: 'JournalArticle' },
            source: 'semanticscholar'
          }
        };
      }
    } catch (e) {}

    // 5. Try arXiv fallback
    try {
      const ar = await arxivService.search({ query: doi });
      const match = ar.data.find(d => d.id === doi || d.attributes.doi === doi);
      if (match) return match;
    } catch (e) {}

    return null;
  }
};
