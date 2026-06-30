import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, SlidersHorizontal, X, FileText, User, Download, ArrowRight } from 'lucide-react';
import axiosClient from '../api/axiosClient';

const SUBJECTS = ['All Subjects', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology',
  'Engineering', 'Economics', 'History', 'Literature', 'Medicine', 'Law', 'Business'];
const SORTS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'downloads', label: 'Most Downloaded' },
  { value: 'oldest', label: 'Oldest First' },
];

export default function Search() {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('All Subjects');
  const [sort, setSort] = useState('newest');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const doSearch = useCallback(async () => {
    setLoading(true); setSearched(true);
    try {
      const params = new URLSearchParams();
      if (query) params.set('search', query);
      if (subject !== 'All Subjects') params.set('subject', subject);
      if (sort !== 'newest') params.set('sort', sort);
      const { data } = await axiosClient.get(`/materials?${params}`);
      setResults(data);
    } catch { setResults([]); }
    finally { setLoading(false); }
  }, [query, subject, sort]);

  // Search on filter changes
  useEffect(() => {
    if (searched) doSearch();
  }, [subject, sort]); // eslint-disable-line

  const handleSubmit = (e) => { e.preventDefault(); doSearch(); };

  const clearSearch = () => { setQuery(''); setResults([]); setSearched(false); };

  return (
    <div className="search-page page-transition">
      <div className="search-hero">
        <h1 className="search-heading">Search <span className="gradient-text">Study Materials</span></h1>
        <p className="search-sub">Find notes, PDFs, and guides shared by students worldwide</p>

        <form onSubmit={handleSubmit} className="search-bar-form">
          <div className="search-bar-wrap glass-panel">
            <SearchIcon size={20} className="search-bar-icon" />
            <input
              id="search-input"
              type="text"
              className="search-bar-input"
              placeholder="Search by title, subject, tags, or uploader…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            {query && (
              <button type="button" className="search-clear-btn" onClick={clearSearch}>
                <X size={18} />
              </button>
            )}
            <button type="submit" className="btn btn-primary" id="search-submit-btn">Search</button>
          </div>
        </form>

        <button className="btn btn-secondary search-filter-toggle" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal size={16} /> Filters {showFilters ? '▲' : '▼'}
        </button>

        {showFilters && (
          <div className="search-filters glass-panel">
            <div className="filter-group">
              <label>Subject</label>
              <select className="form-control" value={subject} onChange={(e) => setSubject(e.target.value)}>
                {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label>Sort by</label>
              <select className="form-control" value={sort} onChange={(e) => setSort(e.target.value)}>
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
            <button className="btn btn-secondary" onClick={() => { setSubject('All Subjects'); setSort('newest'); }}>
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Results */}
      {loading && <div className="loader" />}

      {!loading && searched && (
        <div className="search-results">
          <p className="search-results-count">
            {results.length > 0 ? `Found ${results.length} result${results.length !== 1 ? 's' : ''}` : 'No results found'}
            {query && <> for <strong>"{query}"</strong></>}
          </p>

          {results.length === 0 ? (
            <div className="glass-panel search-empty-state">
              <SearchIcon size={48} color="#475569" />
              <p>Try a different keyword or clear the filters.</p>
              <button className="btn btn-secondary" onClick={clearSearch}>Clear Search</button>
            </div>
          ) : (
            <div className="material-grid">
              {results.map((m) => (
                <div key={m._id} className="material-card glass-panel">
                  <span className="material-badge">{m.subject}</span>
                  <h3 className="material-title">{m.title}</h3>
                  <div className="material-meta">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <User size={14} /> {m.uploadedBy}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <Download size={14} /> {m.downloadCount || 0} downloads
                    </div>
                    {m.tags?.length > 0 && (
                      <div className="tag-row">
                        {m.tags.map((t) => <span key={t} className="tag-chip">#{t}</span>)}
                      </div>
                    )}
                  </div>
                  <Link to={`/materials/${m._id}`} className="btn btn-secondary"
                    style={{ width: '100%', justifyContent: 'center' }}>
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {!searched && (
        <div className="search-prompt">
          <FileText size={64} color="#334155" />
          <p>Enter a keyword above to search the material library</p>
        </div>
      )}
    </div>
  );
}
