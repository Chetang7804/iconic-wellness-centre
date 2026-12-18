import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FileText, Search } from 'lucide-react';
import { siteData } from '../data/siteData';

function highlightSnippet(content, query) {
  const lowerContent = content.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const idx = lowerContent.indexOf(lowerQuery);
  if (idx === -1) {
    return content.slice(0, 110) + (content.length > 110 ? '...' : '');
  }
  const start = Math.max(0, idx - 35);
  const end = Math.min(content.length, idx + query.length + 65);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < content.length ? '...' : '';
  const before = content.slice(start, idx);
  const match = content.slice(idx, idx + query.length);
  const after = content.slice(idx + query.length, end);

  return (
    <>
      <span>
        {prefix}
        {before}
      </span>
      <span className="o_search_matching_text text-body font-medium relative">{match}</span>
      <span>
        {after}
        {suffix}
      </span>
    </>
  );
}

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const activeQuery = (searchParams.get('search') ?? '').trim();
  const [inputValue, setInputValue] = useState(activeQuery);

  const results = useMemo(() => {
    if (!activeQuery) return [];
    const q = activeQuery.toLowerCase();
    return siteData.searchablePages.filter(
      (page) =>
        page.title.toLowerCase().includes(q) ||
        page.content.toLowerCase().includes(q)
    );
  }, [activeQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = inputValue.trim();
    navigate(q ? `/website/search?search=${encodeURIComponent(q)}` : '/website/search');
  };

  return (
    <div id="wrap">
      <div className="o_search_page container pt24 pb24">
        <div className="row justify-center">
          <div className="col-12 col-xxl-10">
            <form
              method="get"
              className="o_searchbar_form s_searchbar_input"
              onSubmit={handleSubmit}
            >
              <div role="search" className="mt-2 o_search_input_group input-group">
                <input
                  type="search"
                  name="search"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="border-0 bg-light search-query form-control oe_search_box"
                  placeholder="Search..."
                  aria-label="Search"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  title="Search"
                  className="btn btn-light oe_search_button"
                >
                  {activeQuery ? (
                    <small className="o_search_found_results">
                      <span className="o_search_count">{results.length}</span> result(s)
                    </small>
                  ) : (
                    <Search size={16} strokeWidth={2} />
                  )}
                </button>
              </div>
            </form>

            {!activeQuery ? (
              <div className="text-center">
                <div className="mt-12 mb-4 flex justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="115"
                    height="80"
                    viewBox="0 0 115 80"
                    fill="none"
                  >
                    <path
                      d="M39.2256 21.8668C46.3304 13.0757 59.2314 11.7663 68.019 19.0611C76.5217 26.1193 77.8477 38.4309 71.3195 47.1853L85.8336 61.6996L81.8665 65.6667L67.5676 51.368C59.9375 57.2137 49.2986 57.044 41.8431 50.8589C33.0555 43.5641 32.1207 30.658 39.2256 21.8668ZM54.9349 20.0096C46.6261 20.0096 39.9791 26.6566 39.9791 34.9654C39.9791 43.2742 46.7923 49.9212 54.9349 49.9212C63.2436 49.9212 69.8906 43.2742 69.8906 34.9654C69.8906 26.6566 63.2436 20.0096 54.9349 20.0096Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <p>Specify a search term.</p>
              </div>
            ) : (
              <div className="o_searchbar_result">
                {results.length > 0 ? (
                  <section id="pages" className="mb-6 mt-6">
                    <h2 className="small font-normal text-muted mb-3">
                      Pages - {results.length} {results.length === 1 ? 'result' : 'results'}
                    </h2>
                    <ul className="list-unstyled p-0 m-0">
                      {results.map((page) => (
                        <li key={page.url} className="o_search_result_item rounded">
                          <Link
                            className="o_search_result_link flex gap-3 p-2 no-underline text-muted"
                            to={page.url}
                          >
                            <span className="o_search_result_image text-muted">
                              <FileText size={16} />
                            </span>
                            <div className="o_search_result_content flex flex-col flex-grow">
                              <div>
                                <h3 className="h6 mb-0 inline text-gray-900">{page.title}</h3>
                              </div>
                              <div className="o_search_result_description">
                                <p className="o_line_clamp_1 mb-0 small">
                                  {highlightSnippet(page.content, activeQuery)}
                                </p>
                              </div>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : (
                  <div className="text-center mt-12">
                    <p className="text-muted">
                      No results found for &ldquo;{activeQuery}&rdquo;.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
