import { FaHeart, FaRegHeart, FaAmazon, FaBookReader, FaBookOpen, FaShoppingBag, FaShoppingCart } from "react-icons/fa";
import { getFileUrl, NO_COVER_IMAGE } from "../utils/fileUrl";
import "../styles/Library.css";

const STORES = [
  ["kindleUrl", "Read on Kindle", FaBookOpen],
  ["amazonPrintUrl", "Buy on Amazon", FaAmazon],
  ["flipkartPrintUrl", "Buy on Flipkart", FaShoppingBag],
];

function BookCard({ book, action, inWishlist, onOpen, onAction, onToggleWishlist }) {
  const stores = STORES.filter(([key]) => book[key]);

  return (
    <div
      className="library-card d-flex flex-column rounded-4"
      role="link"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" && e.target === e.currentTarget) onOpen();
      }}
    >
      <div className="library-card-img-wrap position-relative">
        <img
          src={getFileUrl(book.coverImage || book.image || book.imageUrl)}
          alt={book.title || "Book Cover"}
          className="library-card-img"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = NO_COVER_IMAGE;
          }}
        />
        <button
          type="button"
          className="wishlist-icon position-absolute rounded-circle d-flex align-items-center justify-content-center border-0"
          aria-label={inWishlist ? "Remove from favorites" : "Add to favorites"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(book._id);
          }}
        >
          {inWishlist ? <FaHeart color="#ff4757" size={14} /> : <FaRegHeart color="#4A3B47" size={14} />}
        </button>
      </div>

      <div className="library-card-body d-flex flex-column flex-grow-1">
        <h3 className="card-title fw-bold text-truncate mb-0" title={book.title}>{book.title}</h3>
        <p className="card-author text-truncate mb-2">{book.author}</p>

        <div className="card-price-row d-flex align-items-center mb-2">
          {book.isFree ? (
            <span className="meta-pill meta-free">FREE</span>
          ) : book.isSubscriptionRequired ? (
            <span className="meta-pill meta-vip">VIP</span>
          ) : book.price > 0 ? (
            <span className="card-price fw-bold">₹{book.price}</span>
          ) : (
            <span className="meta-pill meta-store">STORE</span>
          )}
        </div>

        <div className="card-action-row d-flex align-items-center gap-2 mt-auto" onClick={(e) => e.stopPropagation()}>
          {action && (
            <button
              type="button"
              className={`btn-action flex-grow-1 rounded-3 fw-semibold d-flex align-items-center justify-content-center gap-2 btn-${action.kind}`}
              onClick={(e) => onAction(e, book, action)}
            >
              {action.kind === "buy" ? <FaShoppingCart size={12} /> : <FaBookReader size={12} />}
              {action.label}
            </button>
          )}

          {stores.length > 0 && (
            <div className="external-store-links d-flex align-items-center gap-1 flex-shrink-0">
              {stores.map(([key, label, Icon]) => (
                <a key={key} href={book[key]} target="_blank" rel="noreferrer" className="store-square-btn" title={label} aria-label={label}>
                  <Icon size={12} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookCard;