// Helper: format number with dot separators (VNĐ style, đơn giản)
function formatVND(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Global: badge giỏ hàng + toast/alert đơn giản
document.addEventListener("DOMContentLoaded", () => {
  const cartCountEl = document.getElementById("cartCount");

  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name || "Sản phẩm";
      // tăng badge
      const current = parseInt(cartCountEl?.textContent || "0", 10);
      if (cartCountEl) cartCountEl.textContent = current + 1;

      // thông báo
      alert(`Đã thêm ${name} vào giỏ hàng`);
    });
  });

  // Detail: đổi ảnh lớn khi click thumbnail
  const mainImage = document.getElementById("mainImage");
  document.querySelectorAll(".thumb").forEach(th => {
    th.addEventListener("click", () => {
      const target = th.getAttribute("data-target");
      if (mainImage && target) {
        mainImage.src = target;
      }
    });
  });

  // Cart: tính tổng tiền
  const cartBody = document.getElementById("cartTableBody");
  const subtotalEl = document.getElementById("subtotal");
  const shippingEl = document.getElementById("shipping");
  const grandTotalEl = document.getElementById("grandTotal");

  function recalcRow(tr) {
    const price = parseInt(tr.getAttribute("data-price"), 10) || 0;
    const qtyInput = tr.querySelector(".qty-input");
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    const lineTotal = price * qty;
    tr.querySelector(".line-total").textContent = formatVND(lineTotal);
  }

  function recalcTotals() {
    let subtotal = 0;
    cartBody?.querySelectorAll("tr").forEach(tr => {
      const price = parseInt(tr.getAttribute("data-price"), 10) || 0;
      const qty = Math.max(1, parseInt(tr.querySelector(".qty-input").value, 10) || 1);
      subtotal += price * qty;
    });
    const shipping = 30000; // giả lập phí ship cứng
    if (subtotalEl) subtotalEl.textContent = formatVND(subtotal);
    if (shippingEl) shippingEl.textContent = formatVND(shipping);
    if (grandTotalEl) grandTotalEl.textContent = formatVND(subtotal + shipping);
  }

  if (cartBody) {
    // onchange quantity
    cartBody.addEventListener("input", (e) => {
      const target = e.target;
      if (target.classList.contains("qty-input")) {
        const tr = target.closest("tr");
        recalcRow(tr);
        recalcTotals();
      }
    });

    // buttons +/- quantity
    cartBody.addEventListener("click", (e) => {
      const btn = e.target.closest(".qty-btn");
      if (btn) {
        const tr = btn.closest("tr");
        const input = tr.querySelector(".qty-input");
        const change = parseInt(btn.getAttribute("data-change"), 10) || 0;
        const next = Math.max(1, (parseInt(input.value, 10) || 1) + change);
        input.value = next;
        recalcRow(tr);
        recalcTotals();
      }

      // remove row
      const removeBtn = e.target.closest(".remove-row");
      if (removeBtn) {
        removeBtn.closest("tr").remove();
        recalcTotals();
      }
    });

    // initial calc
    cartBody.querySelectorAll("tr").forEach(tr => recalcRow(tr));
    recalcTotals();
  }

  // Contact: validate form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName");
      const email = document.getElementById("email");
      const message = document.getElementById("message");

      let valid = true;

      // reset errors
      document.getElementById("errName").textContent = "";
      document.getElementById("errEmail").textContent = "";
      document.getElementById("errMessage").textContent = "";

      if (!name.value.trim()) {
        document.getElementById("errName").textContent = "Vui lòng nhập họ tên.";
        valid = false;
      }
      if (!email.value.trim()) {
        document.getElementById("errEmail").textContent = "Vui lòng nhập email.";
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        document.getElementById("errEmail").textContent = "Email không hợp lệ.";
        valid = false;
      }
      if (!message.value.trim()) {
        document.getElementById("errMessage").textContent = "Vui lòng nhập nội dung.";
        valid = false;
      }

      if (valid) {
        alert("Cảm ơn bạn! Chúng tôi sẽ phản hồi sớm.");
        contactForm.reset();
      }
    });
  }
});