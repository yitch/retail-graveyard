-- Core business table
CREATE TABLE businesses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
        'cafe', 'restaurant', 'fast_food', 'bakery',
        'bar', 'food_court', 'grocery', 'ghost_kitchen'
    )),
    subcategory TEXT,

    -- Lifecycle
    year_opened INTEGER,
    year_closed INTEGER NOT NULL,
    month_closed INTEGER,
    peak_outlets INTEGER,
    last_known_outlets INTEGER,

    -- Location
    notable_locations TEXT[],
    hq_area TEXT,

    -- Cause of death
    primary_cause TEXT CHECK (primary_cause IN (
        'covid', 'high_rent', 'competition', 'mismanagement',
        'changing_tastes', 'supply_chain', 'scandal', 'pivot',
        'regulatory', 'overexpansion', 'funding', 'unknown'
    )),
    cause_detail TEXT,
    death_summary TEXT,

    -- Visual identity
    brand_primary_color TEXT,
    brand_secondary_color TEXT,
    brand_text_color TEXT,
    logo_url TEXT,
    package_size TEXT DEFAULT 'medium' CHECK (package_size IN (
        'small', 'medium', 'large', 'family'
    )),

    -- Metadata
    source_urls TEXT[],
    acra_uen TEXT,
    data_confidence TEXT DEFAULT 'medium' CHECK (data_confidence IN (
        'high', 'medium', 'low'
    )),

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sources / citations
CREATE TABLE sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,

    source_type TEXT CHECK (source_type IN (
        'news', 'acra', 'data_gov', 'social_media', 'food_blog', 'manual'
    )),
    publication_name TEXT NOT NULL,
    publication_domain TEXT,
    source_tier INTEGER NOT NULL DEFAULT 5 CHECK (source_tier BETWEEN 1 AND 5),
    is_sph BOOLEAN DEFAULT FALSE,

    url TEXT NOT NULL,
    archive_url TEXT,
    title TEXT NOT NULL,
    subtitle TEXT,
    author TEXT,
    published_date DATE,
    excerpt TEXT,
    full_text_hash TEXT,

    is_primary_source BOOLEAN DEFAULT FALSE,
    relevance_score FLOAT,
    key_facts_extracted JSONB,

    scraped_at TIMESTAMPTZ DEFAULT NOW(),
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Obituary narratives (LLM-generated, cached)
CREATE TABLE obituaries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID UNIQUE REFERENCES businesses(id) ON DELETE CASCADE,

    headline TEXT NOT NULL,
    subheadline TEXT,
    narrative TEXT NOT NULL,
    narrative_short TEXT,

    timeline_events JSONB NOT NULL,
    locations JSONB,

    generated_by TEXT DEFAULT 'claude-sonnet',
    source_ids UUID[],
    generated_at TIMESTAMPTZ DEFAULT NOW(),
    last_regenerated TIMESTAMPTZ,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User-submitted memories
CREATE TABLE memories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    author_name TEXT DEFAULT 'Anonymous',
    memory_text TEXT NOT NULL CHECK (char_length(memory_text) <= 500),
    approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Yearly aggregate stats
CREATE TABLE yearly_stats (
    year INTEGER PRIMARY KEY,
    total_closures INTEGER,
    by_category JSONB,
    by_cause JSONB,
    notable_closures TEXT[]
);

-- Indexes
CREATE INDEX idx_businesses_year ON businesses(year_closed);
CREATE INDEX idx_businesses_category ON businesses(category);
CREATE INDEX idx_businesses_slug ON businesses(slug);
CREATE INDEX idx_sources_business ON sources(business_id);
CREATE INDEX idx_sources_tier ON sources(source_tier);
CREATE INDEX idx_sources_sph ON sources(is_sph) WHERE is_sph = TRUE;
CREATE INDEX idx_sources_primary ON sources(is_primary_source) WHERE is_primary_source = TRUE;
CREATE INDEX idx_obituaries_business ON obituaries(business_id);
CREATE INDEX idx_memories_business ON memories(business_id);
CREATE INDEX idx_memories_approved ON memories(approved) WHERE approved = TRUE;
