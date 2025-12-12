# Admin Panel - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Open Admin Panel

```
1. Open admin.html in your browser
2. You'll see the authentication screen
```

### Step 2: Enter Admin Code

```
Code: admin123
✅ You're now logged in (24 hours)
```

### Step 3: Add Your First Product

Go to **"➕ Add Product"** tab

**Basic Information:**

- Product Name: `Samsung Galaxy S25 Pro`
- Category: `Electronics`
- Description: `High-performance flagship phone with AI features`

**Pricing:**

- Price: `899990` (FCFA)
- Compare Price: `999990`
- Discount: `10` (%)
- Stock: `50` units

**Image:**

- Click the upload box
- Select your product image (JPG, PNG, GIF)
- Max size: 5MB

**Specifications:**
Click "+ Add Specification" and add:

- Display: `6.8 inch AMOLED 120Hz`
- Processor: `Snapdragon 8 Gen 3`
- Camera: `200MP Main + 50MP Ultra Wide`
- Battery: `5000 mAh`
- RAM: `12GB`

**Options:**

- ☑️ Featured Product
- ☑️ New Product
- ☑️ On Sale

**Submit:**

- Click "Add Product"
- ✅ Success message appears
- Product is immediately added to your store

### Step 4: View Your Product

1. Go to **"📦 View Products"** tab
2. See your new product in the grid
3. Use Delete/Edit buttons to manage

### Step 5: Export Products (Optional)

1. Go to **"💾 Export Products"** tab
2. Copy the JSON to clipboard
3. Or download as file for backup

---

## 📋 Product Structure Reference

### Required Fields

```javascript
{
  name: "Product Name",
  category: "Electronics",
  price: 99990,
  stock: 50,
  description: "Product description...",
  // Image is uploaded via form
}
```

### Optional Fields

```javascript
{
  comparePrice: 120000,
  discount: 15,
  specifications: {
    "Display": "6.7 inch",
    "Processor": "A17 Pro"
  },
  featured: true,
  isNew: true,
  salePrice: true
}
```

---

## 🎯 Common Scenarios

### Scenario 1: Add Multiple Products Quickly

```
1. Go to "Add Product" tab
2. Add first product
3. Click "Clear Form"
4. Repeat with next product
5. All products saved automatically
```

### Scenario 2: Update Your Inventory

```
1. Go to "View Products"
2. See current stock levels
3. To update stock:
   - Delete old version
   - Add new version with updated stock
   - Or export and edit JSON directly
```

### Scenario 3: Backup Your Products

```
1. Go to "Export Products"
2. Click "Download JSON"
3. Save file safely
4. Keep backup copies
```

### Scenario 4: Access from Mobile

```
1. Open admin.html on your phone
2. Same login process
3. Form is mobile-responsive
4. Upload from phone camera or gallery
```

---

## 🖼️ Image Upload Tips

### Best Practices

- **Size**: Compress to 1-2MB for fast loading
- **Format**: JPG for photos, PNG for graphics
- **Dimensions**: 400x500px is ideal
- **Quality**: High resolution (300DPI)
- **Background**: White/transparent for products

### Common Issues

| Issue            | Solution                       |
| ---------------- | ------------------------------ |
| "File too large" | Compress image to <5MB         |
| Won't upload     | Try different format (JPG/PNG) |
| Blurry preview   | Use higher resolution image    |
| Slow upload      | Check internet connection      |

### Image Tools

- **Resize**: TinyPNG.com, Photopea.com
- **Crop**: Pixlr.com, Canva.com
- **Edit**: Pixlr, GIMP, Paint.NET

---

## 💰 Pricing Examples

### Electronics (Phone)

```
Price: 899990 FCFA
Compare Price: 999990 FCFA
Discount: 10%
Result: 10% off sale price
```

### Fashion (Shirt)

```
Price: 45990 FCFA
Compare Price: 59990 FCFA
Discount: 23%
Result: Shows savings clearly
```

### Home & Garden (Plant)

```
Price: 29990 FCFA
Compare Price: 39990 FCFA
Discount: 25%
Result: Quarter off original price
```

---

## 📊 Specifications Examples

### For Electronics

```
Display: 6.7 inch AMOLED 120Hz
Processor: Apple A17 Pro
Camera: 48MP Main + 12MP Ultra Wide
Battery: 4685 mAh - 29 hours
RAM: 8GB
Storage: 256GB/512GB/1TB
OS: iOS 17
Color: Titanium Black
```

### For Fashion

```
Material: 100% Cotton
Fit: Regular Fit
Sizes: XS-XXL
Colors: Black, White, Blue
Care: Machine wash cold
```

### For Home & Garden

```
Material: Ceramic
Dimensions: 30cm x 30cm x 40cm
Weight: 2.5kg
Color: White
Water: Keep soil moist
Light: Indirect sunlight
```

---

## ⚙️ Advanced Tips

### Custom Categories

Edit `admin.html` line ~333:

```html
<option value="Electronics">Electronics</option>
<option value="Custom Category">Custom Category</option>
```

### Change Admin Code

Edit `js/admin.js` line ~155:

```javascript
const ADMIN_CODE = "your-secure-code-here";
```

### Extend Session Time

Edit `js/admin.js` line ~85:

```javascript
// Change 24 * 60 * 60 * 1000 to your desired time in milliseconds
// 12 hours: 12 * 60 * 60 * 1000
// 7 days: 7 * 24 * 60 * 60 * 1000
```

---

## 🔐 Security Checklist

Before deploying to production:

- [ ] Change admin code to something secure
- [ ] Test login from different devices
- [ ] Add sample products to test
- [ ] Export and backup all products
- [ ] Clear test/demo data
- [ ] Review security settings
- [ ] Test on mobile devices
- [ ] Document your admin code securely

---

## 🆘 Troubleshooting

### "Invalid admin code"

```
✓ Check caps lock is off
✓ Verify correct code
✓ Clear browser cache
✓ Try again
```

### "Image won't upload"

```
✓ Check file size (<5MB)
✓ Verify file format (JPG/PNG/GIF)
✓ Try different image
✓ Check browser storage
```

### "Products not showing"

```
✓ Refresh the page
✓ Check console for errors (F12)
✓ Verify localStorage has space
✓ Try adding a simpler product first
```

### "Session expired"

```
✓ Re-enter admin code
✓ Sessions last 24 hours
✓ This is normal security behavior
✓ Click "Logout" to clear manually
```

---

## 📞 Quick Reference

| Need            | Solution                         |
| --------------- | -------------------------------- |
| Add product     | Click "Add Product" tab          |
| View products   | Click "View Products" tab        |
| Delete product  | Click "Delete" button on product |
| Export products | Click "Export Products" tab      |
| Backup products | Click "Download JSON" button     |
| Change code     | Edit `js/admin.js` line 155      |
| Clear session   | Click "Logout" button            |
| Access on phone | Open admin.html on mobile        |

---

## 🎓 Video Tutorial Summary

1. **Open admin.html** - Navigate to admin panel
2. **Enter code** - Authenticate with admin code
3. **Add product** - Fill in all details
4. **Upload image** - Select product image
5. **Add specs** - Define product specifications
6. **Submit** - Click "Add Product"
7. **View** - See in "View Products" tab
8. **Export** - Download or copy JSON
9. **Deploy** - Import to database

---

**Time to add product**: ~2-3 minutes
**Time to backup**: ~30 seconds
**Time to deploy**: ~5 minutes

✅ **You're all set! Happy selling!**
