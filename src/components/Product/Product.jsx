import styles from "./Product.module.css";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const PRODUCTS_API = "https://ecommerce.routemisr.com/api/v1/products";

const SECTIONS = [
  { id: "all", label: "All Products" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "kids", label: "Kids" },
];

function productSection(product) {
  const names = [
    product.category?.name,
    ...(product.subcategory || []).map((item) => item.name),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (/\b(kids?|children|baby|boys?|girls?)\b/.test(names)) return "kids";
  if (names.includes("women")) return "women";
  if (names.includes("men")) return "men";
  return "other";
}

function formatPrice(value) {
  return `EGP ${Number(value).toLocaleString("en-EG")}`;
}

function Product() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [activeSection, setActiveSection] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addedIds, setAddedIds] = useState({});
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const getData = async () => {
      try {
        const firstPage = await axios.get(PRODUCTS_API, {
          params: { page: 1 },
        });
        const numberOfPages = firstPage.data.metadata?.numberOfPages || 1;
        const remainingPages = await Promise.all(
          Array.from({ length: numberOfPages - 1 }, (_, index) =>
            axios.get(PRODUCTS_API, { params: { page: index + 2 } }),
          ),
        );

        const allProducts = [
          ...(firstPage.data.data || []),
          ...remainingPages.flatMap((response) => response.data.data || []),
        ];
        const uniqueProducts = [
          ...new Map(
            allProducts.map((product) => [product.id, product]),
          ).values(),
        ];

        if (!cancelled) {
          setProducts(uniqueProducts);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) {
          setProducts([]);
          setStatus("error");
        }
      }
    };

    getData();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  useEffect(() => {
    if (!selectedProduct) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedProduct(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedProduct]);

  const sectionCounts = useMemo(() => {
    const counts = { all: products.length, men: 0, women: 0, kids: 0 };
    products.forEach((product) => {
      const section = productSection(product);
      if (section in counts) counts[section] += 1;
    });
    return counts;
  }, [products]);

  const visibleProducts = useMemo(
    () =>
      activeSection === "all"
        ? products
        : products.filter(
            (product) => productSection(product) === activeSection,
          ),
    [activeSection, products],
  );

  const toggleAdded = (productId) => {
    setAddedIds((current) => ({
      ...current,
      [productId]: !current[productId],
    }));
  };

  const renderPrice = (product) => {
    const hasDiscount =
      product.priceAfterDiscount > 0 &&
      product.priceAfterDiscount < product.price;

    return (
      <div className={styles.priceRow}>
        <span className={styles.price}>
          {formatPrice(hasDiscount ? product.priceAfterDiscount : product.price)}
        </span>
        {hasDiscount && (
          <span className={styles.oldPrice}>{formatPrice(product.price)}</span>
        )}
      </div>
    );
  };

  const renderAddButton = (product, className = "") => {
    const isAdded = Boolean(addedIds[product.id]);

    return (
      <button
        type="button"
        aria-pressed={isAdded}
        className={`${styles.addBtn} ${isAdded ? styles.addedBtn : ""} ${className}`}
        onClick={() => toggleAdded(product.id)}
      >
        <i
          className={`fa-solid ${isAdded ? "fa-check" : "fa-cart-plus"}`}
          aria-hidden="true"
        />
        {isAdded ? "Added" : "Add to Cart"}
      </button>
    );
  };

  if (status === "loading") {
    return (
      <div className={styles.stateWrap} role="status" aria-live="polite">
        <div className="spinner-border text-primary" aria-hidden="true" />
        <p>Loading products…</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className={styles.stateWrap} role="alert">
        <i className={`fa-solid fa-triangle-exclamation ${styles.stateIcon}`} />
        <h2>Products could not be loaded</h2>
        <p>Check your connection and try again.</p>
        <button
          type="button"
          className={styles.retryBtn}
          onClick={() => {
            setStatus("loading");
            setReloadKey((key) => key + 1);
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Shop by category</p>
          <h1 className={styles.title}>Products</h1>
        </div>
        <p className={styles.total}>{products.length} products</p>
      </header>

      <div className={styles.filters} role="tablist" aria-label="Product categories">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            role="tab"
            aria-selected={activeSection === section.id}
            className={`${styles.filterBtn} ${
              activeSection === section.id ? styles.activeFilter : ""
            }`}
            onClick={() => setActiveSection(section.id)}
          >
            {section.label}
            <span className={styles.count}>{sectionCounts[section.id]}</span>
          </button>
        ))}
      </div>

      {visibleProducts.length > 0 ? (
        <section className={styles.grid} aria-label="Product list">
          {visibleProducts.map((product) => {
            const hasDiscount =
              product.priceAfterDiscount > 0 &&
              product.priceAfterDiscount < product.price;
            const discountPercent = hasDiscount
              ? Math.round(
                  ((product.price - product.priceAfterDiscount) /
                    product.price) *
                    100,
                )
              : 0;

            return (
              <article key={product.id} className={styles.card}>
                <div className={styles.imageWrap}>
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className={styles.image}
                    loading="lazy"
                  />
                  {hasDiscount && (
                    <span className={styles.discountBadge}>
                      -{discountPercent}%
                    </span>
                  )}
                </div>

                <div className={styles.body}>
                  <div className={styles.metaRow}>
                    <span className={styles.category}>
                      {product.category?.name}
                    </span>
                    {product.ratingsAverage > 0 && (
                      <span
                        className={styles.rating}
                        aria-label={`Rated ${product.ratingsAverage} out of 5`}
                      >
                        <i className="fa-solid fa-star" aria-hidden="true" />
                        {product.ratingsAverage}
                        {product.ratingsQuantity > 0 && (
                          <span className={styles.ratingCount}>
                            ({product.ratingsQuantity})
                          </span>
                        )}
                      </span>
                    )}
                  </div>

                  <h2 className={styles.name} title={product.title}>
                    {product.title}
                  </h2>
                  {product.brand?.name && (
                    <p className={styles.brand}>{product.brand.name}</p>
                  )}

                  {renderPrice(product)}

                  <div className={styles.actions}>
                    {renderAddButton(product)}
                    <button
                      type="button"
                      className={styles.detailsBtn}
                      onClick={() => setSelectedProduct(product)}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className={styles.emptyState}>
          <i className={`fa-solid fa-box-open ${styles.stateIcon}`} />
          <h2>No {activeSection} products yet</h2>
          <p>
            The current catalog does not include products in this category.
          </p>
          <button
            type="button"
            className={styles.retryBtn}
            onClick={() => setActiveSection("all")}
          >
            View all products
          </button>
        </section>
      )}

      {selectedProduct && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProduct(null);
            }
          }}
        >
          <section
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.title}
          >
            <button
              type="button"
              className={styles.closeBtn}
              aria-label="Close product details"
              onClick={() => setSelectedProduct(null)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>

            <div className={styles.modalImageWrap}>
              <img
                src={selectedProduct.imageCover}
                alt={selectedProduct.title}
                className={styles.modalImage}
              />
            </div>

            <div className={styles.modalBody}>
              <span className={styles.category}>
                {selectedProduct.category?.name}
              </span>
              <h2>{selectedProduct.title}</h2>
              {selectedProduct.brand?.name && (
                <p className={styles.brand}>
                  Brand: {selectedProduct.brand.name}
                </p>
              )}
              {selectedProduct.ratingsAverage > 0 && (
                <p className={styles.rating}>
                  <i className="fa-solid fa-star" aria-hidden="true" />{" "}
                  {selectedProduct.ratingsAverage}
                  {selectedProduct.ratingsQuantity > 0 &&
                    ` (${selectedProduct.ratingsQuantity} ratings)`}
                </p>
              )}
              {selectedProduct.description && (
                <p className={styles.description}>
                  {selectedProduct.description}
                </p>
              )}
              {renderPrice(selectedProduct)}
              {renderAddButton(selectedProduct, styles.modalAddBtn)}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default Product;
