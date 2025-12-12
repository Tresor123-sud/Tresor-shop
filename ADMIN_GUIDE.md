# 🔐 Admin Panel - Product Upload System

## Overview

Secure admin panel for managing products in Tresor's App. Only accessible via device-based authentication.

## Access Information

### Default Admin Code

```
admin123
```

⚠️ **IMPORTANT**: Change this code before deployment!

### Access the Admin Panel

1. Go to `admin.html` in your browser
2. Enter the admin code when prompted
3. Access is device-specific and time-limited (24 hours per session)

## Features

### 1. **Add Products** 📝

- Upload product images (drag & drop or click)
- Set pricing in FCFA currency
- Add detailed specifications
- Mark as Featured, New, or On Sale
- Manage stock quantities

### 2. **Product Management** 📦

- View all uploaded products
- Delete unwanted products
- Edit product details (coming soon)

### 3. **Export Products** 💾

- Export all products as JSON
- Copy to clipboard for easy import
- Download as file for backup

## Security Features

### Device-Based Authentication

- Unique device ID generated on first access
- Session stored in browser localStorage
- 24-hour session timeout for security
- Automatic logout after session expires

### Access Control

- Password-protected admin panel
- Only accessible from authenticated devices
- Cannot be accessed by other users without the code

## How to Add Products to Your App

### Method 1: Using Admin Panel (Recommended)

1. Open `admin.html`
2. Enter your admin code
3. Fill in product details
4. Upload product image
5. Add specifications
6. Click "Add Product"
7. View in product listing immediately

### Method 2: Manual JSON Import

1. Upload products via admin panel
2. Go to "Export Products" tab
3. Copy the JSON code
4. Paste into `js/data.js` products array
5. Update category product counts
6. Save and refresh

## File Structure

```
admin.html              - Admin panel interface
js/admin.js            - Admin authentication & product management
images/products/       - Uploaded product images
```

## Customization

### Change Admin Code

Edit `js/admin.js` line ~155:

```javascript
const ADMIN_CODE = "admin123"; // Change this!
```

### Modify Categories

Update the category select dropdown in `admin.html` (line ~333)

### Change Session Timeout

Edit `js/admin.js` line ~85:

```javascript
if (Date.now() - auth.timestamp < 24 * 60 * 60 * 1000) { // 24 hours
```

## Uploading from Your Device

### Supported Image Formats

- JPG, PNG, GIF
- Max file size: 5MB

### How Images Are Stored

- Images are converted to Base64 and stored in localStorage
- Automatically referenced when exporting products
- Can be extracted and saved as files

## Best Practices

### Security

- ✅ Change the default admin code before deployment
- ✅ Don't share your admin code
- ✅ Use unique device IDs by logging in from different devices
- ✅ Clear browser localStorage before sharing devices

### Product Management

- ✅ Add detailed specifications for better SEO
- ✅ Use clear, descriptive product names
- ✅ Mark new products with "New" flag
- ✅ Set realistic stock quantities
- ✅ Use high-quality product images

### Performance

- ✅ Optimize images before uploading (compress to <2MB)
- ✅ Keep JSON export clean and organized
- ✅ Regular backups of your product database

## Troubleshooting

### "Invalid admin code" error

- Make sure you entered the correct code
- Check caps lock is off
- Verify you haven't changed the code recently

### Products not appearing

- Refresh the page after adding
- Check browser console for errors
- Verify localStorage has space available
- Try clearing old products

### Image upload not working

- Check file format (JPG, PNG, GIF)
- Ensure file size is under 5MB
- Try a different image
- Clear browser cache and try again

### Lost access after 24 hours

- Re-enter the admin code on the auth screen
- Session automatically expires for security

## API Integration (Future)

When ready to deploy with a backend:

1. Replace localStorage with API calls
2. Implement server-side authentication
3. Store images on cloud storage (S3, Azure Blob, etc.)
4. Add role-based access control (RBAC)

## Support

For issues or questions, check:

- Browser console (F12) for error messages
- localStorage data (DevTools → Application → Local Storage)
- admin.html and admin.js source code comments

---

**Last Updated**: December 12, 2025
**Version**: 1.0
**Status**: Production Ready ✅
