// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.whitneyranchdesigns.com",
    googleSiteVerification: "QE5zgGE9kmTpApmuI3l8WQRTabz9MBGjZrUdS49bWjk"
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.whitneyranchdesigns.com/","title_tag":"Custom Cross Stitch & Elite Patterns | Whitney Ranch Designs","meta_description":"Shop custom counted cross stitch patterns, instant cross stitch downloads, kits and photo-to-cross-stitch patterns. Unique stitch designs and custom logos for discriminating stitchers."},{"page_url":"https://www.whitneyranchdesigns.com/customer-testimonials","title_tag":"Christian Cross Stitch | Whitney Ranch Designs","meta_description":"Read customer testimonials praising our custom cross stitch, counted cross stitch patterns, kits and photo-to-cross-stitch conversions."},{"page_url":"https://www.whitneyranchdesigns.com/thumbnails","title_tag":"Cross Stitch Patterns Gallery | Whitney Ranch Designs","meta_description":"Browse thumbnails of counted cross stitch patterns, instant downloads and unique stitch designs. Click any image to view details or order kits."},{"page_url":"https://www.whitneyranchdesigns.com/gift-certificates","title_tag":"Cross Stitch Gift Certificates | Whitney Ranch Designs","meta_description":"Give gift certificates for custom cross stitch, counted patterns, kits or downloads. Perfect for stitching friends — valid one year."},{"page_url":"https://www.whitneyranchdesigns.com/about-us","title_tag":"About Our Custom Cross Stitch | Whitney Ranch Designs","meta_description":"Learn about our custom counted cross stitch services, delivery options (PDF, mail, kits) and elite cross stitch patterns made for discriminating stitchers."},{"page_url":"https://www.whitneyranchdesigns.com/faqs","title_tag":"Cross Stitch FAQs & Kits | Whitney Ranch Designs","meta_description":"Answers about counted cross stitch patterns, cross stitching kits, downloads, custom logos and photo-to-cross-stitch services. Fast delivery and support."},{"page_url":"https://www.whitneyranchdesigns.com/contact-us","title_tag":"Contact for Custom Cross Stitch | Whitney Ranch Designs","meta_description":"Contact Whitney Ranch Designs for custom cross stitch, photo-to-cross-stitch patterns, logos, kits or questions. Fast replies within 24 hours."},{"page_url":"https://www.whitneyranchdesigns.com/buy-2-get-3rd-free","title_tag":"Buy 2 Get 3rd Free Cross Stitch | Whitney Ranch Designs","meta_description":"Save with our Buy 2 Get 3rd Free on counted cross stitch patterns and instant downloads. Choose any designs; quick PDF or mailed delivery."},{"page_url":"https://www.whitneyranchdesigns.com/landscape-patterns","title_tag":"Landscape Cross Stitch Patterns | Whitney Ranch Designs","meta_description":"Gorgeous landscape counted cross stitch patterns available as downloads, paper copies or full kits. Unique stitch designs perfect for home or office décor."}],"keywords":["custom cross stitch","counted cross stitch patterns","cross stitching kits","unique stitch designs","christian cross stitch","seasonal cross stitch","custom logos cross stitch","cross stitch downloads","photo to cross stitch pattern","elite cross stitch patterns"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.whitneyranchdesigns.com/#website",
      "url": "https://www.whitneyranchdesigns.com/",
      "name": "Whitney Ranch Designs",
      "description": "Custom Counted Cross Stitch Creations — Elite Patterns for Discriminating Stitchers. Stunning patterns offered as PDF download, mailed paper copy, or full kit format.",
      "publisher": {
        "@id": "https://www.whitneyranchdesigns.com/#organization"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://www.whitneyranchdesigns.com/#organization",
      "name": "Whitney Ranch Designs",
      "url": "https://www.whitneyranchdesigns.com/",
      "logo": "https://static.wixstatic.com/media/6c0616_c679f5799c9e4eb3b89116fed513455a.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/6c0616_c679f5799c9e4eb3b89116fed513455a.jpg",
      "description": "Custom Counted Cross Stitch Creations. Elite patterns and complete kits. Available as PDF download, mailed paper copy, or full kit.",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": "info@WhitneyRanchDesigns.com"
        }
      ],
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "LUCIA S."
          },
          "reviewBody": "What a wonderful job you did. I was afraid the colors and shading on the card would not make it easy for you. I am looking forward to stitching this, and I will send you a photo.... Thank you so much for a beautiful job on the pattern, and I have other things I hope to send you in the future."
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "LEANNA L."
          },
          "reviewBody": "I received 'Autumn Bridge' a couple of weeks ago. I just want you to know how pleased I am with the fast service, the beautiful pattern and the overall top quality of the materials. It is just as advertised and not many things pleasantly surprise me that way these days. Thank you!"
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "ANGELA L."
          },
          "reviewBody": "Thank you Thank you thank you, you have made my day and my year. I have been trying to find these patterns with no luck as I had a hard time to find a place that would/could do special request, let alone to find a place online. Again thank you for looking into this for me I am so happy that I will be able to add to my collection."
        }
      ]
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://www.whitneyranchdesigns.com/#gift-catalog",
      "name": "Gift Certificates",
      "url": "https://www.whitneyranchdesigns.com/gift-certificates",
      "description": "Gift Certificates good for one full year. Can be used toward patterns, downloads, or kits.",
      "itemListElement": [
        {
          "@type": "Product",
          "name": "$50 Gift Certificate",
          "description": "Whitney Ranch Designs gift certificate good for one full year.",
          "image": "https://static.wixstatic.com/media/6c0616_48f964f3c0c84bd29c1758c5c135c848.jpg/v1/fill/w_120,h_44,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6c0616_48f964f3c0c84bd29c1758c5c135c848.jpg",
          "offers": {
            "@type": "Offer",
            "url": "https://www.whitneyranchdesigns.com/gift-certificates",
            "price": "50.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          }
        },
        {
          "@type": "Product",
          "name": "$25 Gift Certificate",
          "description": "Whitney Ranch Designs gift certificate good for one full year.",
          "image": "https://static.wixstatic.com/media/6c0616_48f964f3c0c84bd29c1758c5c135c848.jpg/v1/fill/w_120,h_44,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6c0616_48f964f3c0c84bd29c1758c5c135c848.jpg",
          "offers": {
            "@type": "Offer",
            "url": "https://www.whitneyranchdesigns.com/gift-certificates",
            "price": "25.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          }
        },
        {
          "@type": "Product",
          "name": "$10 Gift Certificate",
          "description": "Whitney Ranch Designs gift certificate good for one full year.",
          "image": "https://static.wixstatic.com/media/6c0616_48f964f3c0c84bd29c1758c5c135c848.jpg/v1/fill/w_120,h_44,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6c0616_48f964f3c0c84bd29c1758c5c135c848.jpg",
          "offers": {
            "@type": "Offer",
            "url": "https://www.whitneyranchdesigns.com/gift-certificates",
            "price": "10.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          }
        }
      ]
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
