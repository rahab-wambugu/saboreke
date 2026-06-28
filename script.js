// scroll reveal
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".rise").forEach(el => io.observe(el));
  
  // close mobile menu on link tap
  document.querySelectorAll("#navlinks a").forEach(a =>
    a.addEventListener("click", () => document.getElementById("navlinks").classList.remove("open"))
  );
  
  // quote -> mailto
  function v(id) {
    return (document.getElementById(id).value || "").trim();
  }
  
  function sendQuote() {
    const subject = "Quote request — " + (v("q-org") || v("q-name") || "New enquiry");
    const lines = [
      "Full name: " + v("q-name"),
      "Organization: " + v("q-org"),
      "Phone: " + v("q-phone"),
      "Email: " + v("q-email"),
      "Products required: " + v("q-products"),
      "Quantity: " + v("q-qty"),
      "Delivery location: " + v("q-loc"),
      "Additional details: " + v("q-notes")
    ];
    const body = "Hello Sabore Limited,%0D%0A%0D%0AI would like to request a quotation.%0D%0A%0D%0A"
      + lines.join("%0D%0A");
    window.location.href = "mailto:saborelimited@gmail.com?subject="
      + encodeURIComponent(subject) + "&body=" + body;
  }