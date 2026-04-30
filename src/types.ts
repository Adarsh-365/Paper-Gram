export interface DOIResult {
  id: string;
  type: string;
  sourceType: 'datacite' | 'crossref' | 'openalex' | 'arxiv';
  attributes: {
    doi: string;
    identifiers?: Array<{ identifier: string; identifierType: string }>;
    creators: Array<{ name: string; givenName?: string; familyName?: string; nameIdentifiers?: any[] }>;
    titles: Array<{ title: string }>;
    publisher: string;
    publicationYear: number;
    subjects?: Array<{ subject: string }>;
    contributors?: any[];
    dates?: Array<{ date: string; dateType: string }>;
    language?: string;
    types: { resourceType?: string; resourceTypeGeneral: string };
    relatedIdentifiers?: any[];
    sizes?: string[];
    formats?: string[];
    version?: string;
    rightsList?: Array<{ rights?: string; rightsUri?: string }>;
    descriptions?: Array<{ description: string; descriptionType?: string }>;
    geoLocations?: any[];
    fundingReferences?: any[];
    url: string;
    metadataVersion?: number;
    schemaVersion?: string;
    source: string;
    isActive?: boolean;
    state?: string;
    reason?: any;
    created?: string;
    registered?: string;
    published?: string;
    updated?: string;
    citationCount?: number;
    journal?: string;
  };
}

export interface AuthorResult {
  id: string;
  name: string;
  orcid?: string;
  ids?: {
    openalex?: string;
    orcid?: string;
    mag?: string;
    scopus?: string;
    twitter?: string;
    wikipedia?: string;
  };
  relevance_score?: number;
  display_name: string;
  display_name_alternatives?: string[];
  works_count: number;
  cited_by_count: number;
  counts_by_year?: Array<{
    year: number;
    works_count: number;
    cited_by_count: number;
  }>;
  affiliations?: Array<{
    institution: {
      id: string;
      display_name: string;
      country_code?: string;
      type?: string;
    };
    years?: number[];
  }>;
  last_known_institution?: {
    id: string;
    display_name: string;
    country_code?: string;
    type?: string;
  };
  summaryStats?: {
    h_index: number;
    i10_index: number;
  };
  x_concepts?: Array<{
    id: string;
    display_name: string;
    level: number;
    score: number;
  }>;
  source: 'openalex' | 'semanticscholar';
}

export interface SearchParams {
  query?: string;
  resourceType?: string;
  year?: number | string;
  publisher?: string;
  page?: number;
  source?: 'all' | 'datacite' | 'crossref' | 'openalex' | 'arxiv' | 'semanticscholar';
}
