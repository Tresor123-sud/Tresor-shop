// Admin Panel - Product Management
// ================================
// Secure admin-only product upload and management system
// Access controlled via device-based authentication code

class AdminPanel {
  constructor() {
    this.uploadedProducts = this.loadUploadedProducts();
    this.isAuthenticated = this.checkAuthentication();
    this.nextSpecId = 0;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderAuthScreen();
  }

  // ===== Authentication System =====
  checkAuthentication() {
    const authData = localStorage.getItem("adminAuth");
    if (authData) {
      const auth = JSON.parse(authData);
      // Check if auth is still valid (24 hours)
      if (Date.now() - auth.timestamp < 24 * 60 * 60 * 1000) {
        return true;
      }
    }
    return false;
  }

  setAuthenticated(code) {
    // Store auth with timestamp
    const authData = {
      code: code,
      timestamp: Date.now(),
      deviceId: this.getDeviceId(),
    };
    localStorage.setItem("adminAuth", JSON.stringify(authData));
    this.isAuthenticated = true;
  }

  logout() {
    localStorage.removeItem("adminAuth");
    this.isAuthenticated = false;
    this.renderAuthScreen();
  }

  getDeviceId() {
    // Generate a simple device ID based on browser info
    let deviceId = localStorage.getItem("deviceId");
    if (!deviceId) {
      deviceId = this.generateDeviceId();
      localStorage.setItem("deviceId", deviceId);
    }
    return deviceId;
  }

  generateDeviceId() {
    const ua = navigator.userAgent;
    const screen = window.screen.width + "x" + window.screen.height;
    const tz = new Date().getTimezoneOffset();
    return btoa(ua + screen + tz).substring(0, 20);
  }

  // ===== UI Setup =====
  setupEventListeners() {
    // Auth form
    const authForm = document.getElementById("authForm");
    if (authForm) {
      authForm.addEventListener("submit", (e) => this.handleAuthSubmit(e));
    }

    // Logout button
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => this.logout());
    }

    // Tab navigation
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", (e) =>
        this.switchTab(e.target.dataset.tab)
      );
    });

    // Product form
    const productForm = document.getElementById("productForm");
    if (productForm) {
      productForm.addEventListener("submit", (e) =>
        this.handleProductSubmit(e)
      );
    }

    // Image upload
    this.setupImageUpload();

    // Specifications
    document.getElementById("addSpecBtn")?.addEventListener("click", () => {
      this.addSpecificationInput();
    });

    // Export
    document
      .getElementById("copyExportBtn")
      ?.addEventListener("click", () => this.copyExportToClipboard());
    document
      .getElementById("downloadExportBtn")
      ?.addEventListener("click", () => this.downloadExport());
  }

  renderAuthScreen() {
    const authScreen = document.getElementById("authScreen");
    const dashboard = document.getElementById("adminDashboard");

    if (this.isAuthenticated) {
      authScreen.classList.add("hidden");
      dashboard.classList.remove("hidden");
      this.loadProductsTab();
      this.loadExportTab();
    } else {
      authScreen.classList.remove("hidden");
      dashboard.classList.add("hidden");
    }
  }

  handleAuthSubmit(e) {
    e.preventDefault();
    const code = document.getElementById("adminCode").value;
    const errorMsg = document.getElementById("authError");

    // Default admin code - change this to your secure code!
    // For production, use a more secure method
    const ADMIN_CODE = "admin123"; // Change this to your secure code

    if (code === ADMIN_CODE) {
      this.setAuthenticated(code);
      document.getElementById("authForm").reset();
      errorMsg.classList.remove("show");
      this.renderAuthScreen();
      this.showNotification("✅ Logged in successfully!", "success");
    } else {
      errorMsg.textContent = "❌ Invalid admin code. Please try again.";
      errorMsg.classList.add("show");
      document.getElementById("adminCode").focus();
      this.showNotification("❌ Invalid admin code", "error");
    }
  }

  // ===== Notifications =====
  showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      background: ${type === "success" ? "#4caf50" : type === "error" ? "#f44336" : "#2196f3"};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      animation: slideIn 0.3s ease;
      font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // ===== Tab Management =====
  switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll(".tab-content").forEach((tab) => {
      tab.classList.remove("active");
    });
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.remove("active");
    });

    // Show selected tab
    document.getElementById(tabName + "Tab").classList.add("active");
    event.target.classList.add("active");

    // Load tab-specific content
    if (tabName === "products") {
      this.loadProductsTab();
    } else if (tabName === "export") {
      this.loadExportTab();
    }
  }

  // ===== Image Upload =====
  setupImageUpload() {
    const uploadBox = document.getElementById("imageUploadBox");
    const fileInput = document.getElementById("productImage");

    uploadBox.addEventListener("click", () => fileInput.click());

    uploadBox.addEventListener("dragover", (e) => {
      e.preventDefault();
      uploadBox.classList.add("dragging");
    });

    uploadBox.addEventListener("dragleave", () => {
      uploadBox.classList.remove("dragging");
    });

    uploadBox.addEventListener("drop", (e) => {
      e.preventDefault();
      uploadBox.classList.remove("dragging");
      const files = e.dataTransfer.files;
      if (files.length) {
        fileInput.files = files;
        this.handleImageSelect();
      }
    });

    fileInput.addEventListener("change", () => this.handleImageSelect());
  }

  handleImageSelect() {
    const fileInput = document.getElementById("productImage");
    const file = fileInput.files[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("❌ Please select a valid image file");
      fileInput.value = "";
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("❌ File size must be less than 5MB");
      fileInput.value = "";
      return;
    }

    // Read file as data URL
    const reader = new FileReader();
    reader.onload = (e) => {
      const preview = document.getElementById("imagePreview");
      const previewImg = document.getElementById("previewImg");
      previewImg.src = e.target.result;
      preview.classList.add("show");
    };
    reader.onerror = () => {
      alert("❌ Error reading file. Please try again.");
      fileInput.value = "";
    };
    reader.readAsDataURL(file);
  }

  // ===== Specifications =====
  addSpecificationInput() {
    const container = document.getElementById("specsContainer");
    const specId = this.nextSpecId++;
    const specInput = document.createElement("div");
    specInput.className = "spec-input";
    specInput.id = `spec-${specId}`;
    specInput.innerHTML = `
      <input type="text" placeholder="Spec name (e.g., Display)" class="spec-name" />
      <input type="text" placeholder="Spec value (e.g., 6.7 inch)" class="spec-value" />
      <button type="button" class="btn-delete-spec" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(specInput);
  }

  getSpecifications() {
    const specs = {};
    let specCount = 0;
    document.querySelectorAll(".spec-input").forEach((input) => {
      const name = input.querySelector(".spec-name").value.trim();
      const value = input.querySelector(".spec-value").value.trim();
      if (name && value) {
        specs[name] = value;
        specCount++;
      }
    });
    return specs;
  }

  // ===== Product Management =====
  async handleProductSubmit(e) {
    e.preventDefault();

    // Validate form
    const productName = document.getElementById("productName").value.trim();
    const productCategory = document.getElementById("productCategory").value;
    const productPrice = parseInt(document.getElementById("productPrice").value);
    const productStock = parseInt(document.getElementById("productStock").value);
    const productDescription = document.getElementById("productDescription").value.trim();
    const productDiscount = parseInt(document.getElementById("productDiscount").value) || 0;
    const productComparePrice = parseInt(document.getElementById("productComparePrice").value) || 0;

    if (!productName) {
      alert("❌ Please enter a product name");
      return;
    }
    if (!productCategory) {
      alert("❌ Please select a category");
      return;
    }
    if (!productPrice || productPrice <= 0) {
      alert("❌ Please enter a valid price (must be greater than 0)");
      return;
    }
    if (productComparePrice < 0) {
      alert("❌ Compare price cannot be negative");
      return;
    }
    if (productDiscount < 0 || productDiscount > 100) {
      alert("❌ Discount must be between 0 and 100%");
      return;
    }
    if (!productStock || productStock < 0) {
      alert("❌ Please enter valid stock quantity");
      return;
    }
    if (!productDescription) {
      alert("❌ Please enter a product description");
      return;
    }

    const fileInput = document.getElementById("productImage");
    if (!fileInput.files.length) {
      alert("❌ Please upload a product image");
      return;
    }

    // Read image as data URL for storage
    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = (e) => {
      const imageData = e.target.result;

      // Get specifications
      const specifications = this.getSpecifications();

      // Get next product ID
      const nextId = this.getNextProductId();

      // Create product object
      const product = {
        id: nextId,
        name: productName,
        slug: this.generateSlug(productName),
        category: productCategory,
        categorySlug: this.generateSlug(productCategory),
        price: productPrice,
        comparePrice: productComparePrice,
        discount: productDiscount,
        salePrice: productPrice, // Actual sale price after discount
        description: productDescription,
        image: imageData, // Store as base64
        images: [imageData],
        rating: 5,
        reviewCount: 0,
        stock: productStock,
        sku: `SKU-${nextId}-${Date.now()}`,
        featured: document.getElementById("isFeatured").checked,
        isNew: document.getElementById("isNew").checked,
        onSale: document.getElementById("isSale").checked,
        specifications: specifications,
        reviews: [],
        createdAt: new Date().toISOString(),
      };

      // Save product
      this.uploadedProducts.push(product);
      this.saveUploadedProducts();

      // Show success message
      this.showNotification(`✅ Product "${productName}" added successfully!`, "success");

      // Reset form
      document.getElementById("productForm").reset();
      document.getElementById("imagePreview").classList.remove("show");
      document.getElementById("specsContainer").innerHTML = "";
      this.nextSpecId = 0;

      // Reload products tab
      this.loadProductsTab();
    };

    reader.readAsDataURL(file);
  }

  loadProductsTab() {
    const container = document.getElementById("productsContainer");

    if (this.uploadedProducts.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p>📦 No products uploaded yet</p>
          <p style="font-size: 14px;">Go to "Add Product" tab to create your first product</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.uploadedProducts
      .map(
        (product) => `
      <div class="product-card">
        <img src="${product.image}" alt="${
          product.name
        }" class="product-image" />
        <div class="product-info">
          <div class="product-name">${product.name}</div>
          <div class="product-price">FCFA ${product.price.toLocaleString()}</div>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-bottom: 10px;">
            Stock: ${product.stock} | ID: ${product.id}
          </div>
          <div class="product-actions">
            <button class="btn-edit" onclick="adminPanel.editProduct(${
              product.id
            })">Edit</button>
            <button class="btn-delete" onclick="adminPanel.deleteProduct(${
              product.id
            })">Delete</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  deleteProduct(productId) {
    if (confirm("Are you sure you want to delete this product?")) {
      this.uploadedProducts = this.uploadedProducts.filter(
        (p) => p.id !== productId
      );
      this.saveUploadedProducts();
      this.loadProductsTab();
    }
  }

  editProduct(productId) {
    alert(
      "Edit functionality coming soon! For now, delete and re-add the product."
    );
  }

  loadExportTab() {
    const exportText = document.getElementById("exportText");
    const jsonProducts = JSON.stringify(this.uploadedProducts, null, 2);
    exportText.value = jsonProducts;

    // Remove base64 images from export (too large for JSON)
    const productsForExport = this.uploadedProducts.map((p) => ({
      ...p,
      image: `images/products/${p.slug}.jpg`, // Reference local file instead
      images: [`images/products/${p.slug}.jpg`],
    }));

    exportText.value =
      "// Paste this into your js/data.js products array:\n\n" +
      JSON.stringify(productsForExport, null, 2);
  }

  copyExportToClipboard() {
    const exportText = document.getElementById("exportText");
    exportText.select();
    document.execCommand("copy");
    alert("✅ Copied to clipboard!");
  }

  downloadExport() {
    const exportText = document.getElementById("exportText");
    const blob = new Blob([exportText.value], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `products-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ===== Utilities =====
  generateSlug(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  getNextProductId() {
    const maxId = Math.max(
      0,
      ...this.uploadedProducts.map((p) => p.id),
      40 // Current max from data.js
    );
    return maxId + 1;
  }

  saveUploadedProducts() {
    localStorage.setItem(
      "uploadedProducts",
      JSON.stringify(this.uploadedProducts)
    );
  }

  loadUploadedProducts() {
    const saved = localStorage.getItem("uploadedProducts");
    return saved ? JSON.parse(saved) : [];
  }
}

// Initialize Admin Panel
const adminPanel = new AdminPanel();
