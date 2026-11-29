(() => {
  const bar = document.querySelector('.sticky-cta');
  const button = bar.querySelector('button');
  const label = bar.querySelector('.sticky-cta__label');
  const confirmation = bar.querySelector('.sticky-cta__confirmation');
  const purchaseRow = document.querySelector('.product-purchase__actions');
  const drawer = document.querySelector('.cart-drawer');
  const thumbnail = bar.querySelector('.sticky-cta__thumbnail');
  let confirmationTimer;

  thumbnail.src = galleryItems.find(({ type }) => type === 'image').src;
  bar.querySelector('.sticky-cta__current').textContent = formatProductPrice(productPricing.price);
  bar.querySelector('.sticky-cta__original').textContent = formatProductPrice(productPricing.comparePrice);

  function setVisibility(pastPurchaseRow) {
    const visible = pastPurchaseRow && !drawer.open;
    if (bar.inert === !visible) return;
    bar.setAttribute('aria-hidden', String(!visible));
    bar.inert = !visible;
    button.tabIndex = visible ? 0 : -1;
  }

  function updateVisibility() {
    setVisibility(purchaseRow.getBoundingClientRect().bottom <= 0);
  }

  new IntersectionObserver(([entry]) => {
    setVisibility(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
  }).observe(purchaseRow);

  // A scroll jump can move the row from below to above without intersecting.
  window.addEventListener('scroll', updateVisibility, { passive: true });
  new MutationObserver(updateVisibility).observe(drawer, { attributes: true, attributeFilter: ['open'] });

  button.addEventListener('click', () => {
    label.hidden = true;
    confirmation.hidden = false;
    window.clearTimeout(confirmationTimer);
    confirmationTimer = window.setTimeout(() => {
      label.hidden = false;
      confirmation.hidden = true;
    }, 1500);

    button.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent('lmd:add-to-cart', {
      detail: {
        productId: 'the-brag-book-journal',
        quantity: Number(quantityOutput.value) || 1,
        price: productPricing.price,
      },
    }));
  });
})();
