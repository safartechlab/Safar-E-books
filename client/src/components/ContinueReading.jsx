import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FaInfoCircle, FaTimes, FaBookOpen } from "react-icons/fa";
import API from "../api/axios";
import { toast } from "react-toastify";

import "../styles/ContinueReading.css";
import "../styles/Library.css";
import "../styles/NewArrivals.css";

const PLACEHOLDER_COVER = "/placeholder-cover.jpg";
const DISPLAY_LIMIT = 6;

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

function getImageUrl(path) {
  if (!path) return PLACEHOLDER_COVER;
  if (path.startsWith("http")) return path;
  const baseURL = API.defaults.baseURL
    ? API.defaults.baseURL.replace(/\/api\/?$/, "")
    : "http://localhost:5000";
  return `${baseURL}${path.startsWith("/") ? "" : "/"}${path}`;
}

function ContinueReading() {
  const navigate = useNavigate();
  const [user] = useState(getStoredUser);
  const [continueReading, setContinueReading] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContinueReading = useCallback(async () => {
    if (!user?._id) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await API.get(`/reading-history`);
      const historyList = res.data?.history || [];
      const validHistory = historyList.filter((item) => item && item.book);
      setContinueReading(validHistory);
    } catch (err) {
      setError("We couldn't load your reading history.");
    } finally {
      setLoading(false);
    }
  }, [user?._id]);

  useEffect(() => {
    fetchContinueReading();
  }, [fetchContinueReading]);

  const sortedReading = useMemo(() => {
    return [...continueReading].sort((a, b) => {
      const aTime = new Date(a.updatedAt || a.lastReadAt || 0).getTime();
      const bTime = new Date(b.updatedAt || b.lastReadAt || 0).getTime();
      return bTime - aTime;
    });
  }, [continueReading]);

  const handleRemove = async (e, item) => {
    e.stopPropagation();
    if (!window.confirm("Remove this book from Continue Reading?")) return;

    const historyId = item._id;
    const prevState = continueReading;
    setContinueReading((prev) => prev.filter((h) => h._id !== historyId));

    try {
      await API.delete(`/reading-history/${historyId}`);
    } catch (err) {
      setContinueReading(prevState);
      toast.error("Couldn't remove that book.");
    }
  };

  if (!user || (!loading && continueReading.length === 0)) return null;

  const firstName = user?.name ? user.name.split(" ")[0] : "Reader";
  const visibleItems = sortedReading.slice(0, DISPLAY_LIMIT);

  return (
    <section className="continue-reading-section">
      <div className="container">
        {/* Heading */}
        <div className="cr-header-wrap mb-3">
          <h2 className="continue-section-heading">
            Continue Reading for {firstName}
          </h2>
        </div>

        <div className="na-scroll-track">
          {visibleItems.map((item) => {
            const book = item.book;
            const currentPage = item.currentPage || 1;
            const percentage = Math.min(100, Math.max(0, Math.round(Number(item.percentage) || 0)));
            const isFinished = percentage >= 100;
            const langQuery = item.language ? `&lang=${encodeURIComponent(item.language)}` : "";
            const openReader = () =>
              navigate(`/reader/${book._id}?page=${isFinished ? 1 : currentPage}${langQuery}`);

            return (
              <div className="library-card d-flex flex-column rounded-4" key={item._id || book._id} onClick={openReader}>
                <div className="library-card-img-wrap position-relative">
                  <img
                    src={getImageUrl(book.coverImage)}
                    alt={book.title}
                    className="library-card-img"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = PLACEHOLDER_COVER;
                    }}
                  />
                </div>

                <div className="library-card-body d-flex flex-column flex-grow-1">
                  <h3 className="card-title fw-bold text-truncate mb-0" title={book.title}>{book.title}</h3>
                  <p className="card-author text-truncate mb-2">{book.author}</p>

                  <div className="card-price-row d-flex align-items-center mb-2 gap-2">
                    <div className="card-progress flex-grow-1">
                      <span style={{ width: `${percentage}%` }} />
                    </div>
                    <span className="card-progress-text">{isFinished ? "Finished" : `${percentage}%`}</span>
                  </div>

                  <div className="card-action-row cr-actions d-flex align-items-center gap-1 mt-auto" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="btn-action flex-grow-1 rounded-3 fw-semibold d-flex align-items-center justify-content-center gap-2"
                      onClick={openReader}
                    >
                      <FaBookOpen size={12} />
                      {isFinished ? "Read again" : "Continue"}
                    </button>
                    <button type="button" className="store-square-btn" title="Book details" aria-label="Book details" onClick={() => navigate(`/book/${book._id}`)}>
                      <FaInfoCircle size={13} />
                    </button>
                    <button type="button" className="store-square-btn" title="Remove" aria-label="Remove" onClick={(e) => handleRemove(e, item)}>
                      <FaTimes size={12} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ContinueReading;