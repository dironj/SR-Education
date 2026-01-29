# SR Education - Language & Skill Development Website

A modern, responsive website for SR Education offering online language and skill development courses in English and Tamil.

## Features

- 🎨 **Modern Design**: Clean, professional UI with smooth animations
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 📧 **Formspree Integration**: Contact forms send directly to your email
- 🚀 **Fast & Lightweight**: Optimized for performance
- ♿ **Accessible**: Built with accessibility best practices

## Setup Instructions

### 1. Formspree Configuration

The website uses [Formspree](https://formspree.io/) to handle form submissions. You need to set up two forms:

#### Step 1: Create Formspree Account
1. Go to [https://formspree.io/](https://formspree.io/)
2. Sign up for a free account (allows 50 submissions/month on free plan)
3. Verify your email address

#### Step 2: Configure Your Form
1. In Formspree dashboard, find your form with endpoint `xvzravan`
2. **IMPORTANT**: Make sure the email is set to: **rsadhu444@gmail.com**
3. Enable **"Reply-To"** feature (this allows you to reply directly to the person who filled the form)
4. Both forms on your website use the same endpoint, so all submissions will come to your email

**Note**: If you want separate forms for better organization:
- Create a second form in Formspree
- Set it to send to **rsadhu444@gmail.com**
- Update the `leadForm` action in index.html with the new endpoint

#### Step 3: Verify Form Configuration ✅
**Both forms are already configured!** They use the endpoint: `https://formspree.io/f/xvzravan`

**What happens when someone submits a form:**
1. ✅ Form submission goes to Formspree
2. ✅ Formspree sends email to **rsadhu444@gmail.com**
3. ✅ Email includes all form details (name, phone, email, message)
4. ✅ Reply-To is set to the person's email (if they provided one)
5. ✅ You can click "Reply" in your email to respond directly to them

**To test:**
1. Fill out either form on your website
2. Submit it
3. Check your email inbox at **rsadhu444@gmail.com**
4. You should receive the enquiry with all details
5. Click "Reply" - it should go back to the person who submitted

### 2. Deploy Your Website

You can host this website on any static hosting service:

#### Option A: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files (index.html, style.css, script.js)
3. Go to Settings → Pages
4. Select your main branch and save
5. Your site will be live at `https://yourusername.github.io/repository-name`

#### Option B: Netlify (Free)
1. Go to [https://www.netlify.com/](https://www.netlify.com/)
2. Sign up/login
3. Drag and drop your project folder
4. Your site will be live instantly

#### Option C: Vercel (Free)
1. Go to [https://vercel.com/](https://vercel.com/)
2. Sign up/login
3. Import your project
4. Deploy

### 3. Custom Domain (Optional)

If you have a custom domain:
1. Follow your hosting provider's instructions to add your domain
2. Update any hardcoded URLs if needed

## File Structure

```
SR Education/
├── index.html          # Main HTML file
├── style.css           # All styles and responsive design
├── script.js           # JavaScript for interactions and form handling
└── README.md           # This file
```

## Contact Information

- **Email**: rsadhu444@gmail.com
- **WhatsApp**: +44 7438 433587
- **LinkedIn**: [sdaniya-ravichandran-b06677227](https://www.linkedin.com/in/sdaniya-ravichandran-b06677227)

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables
- **JavaScript (ES6+)**: Form handling and interactions
- **Bootstrap 5**: Responsive grid and components
- **Font Awesome 6**: Icons
- **Google Fonts**: Plus Jakarta Sans
- **Formspree**: Form submission handling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Forms Not Sending?
1. Check that you've replaced `YOUR_FORM_ID_HERE` with your actual Formspree endpoint
2. Verify your Formspree account is active
3. Check browser console for errors (F12 → Console tab)
4. Ensure you haven't exceeded Formspree's free plan limit (50/month)

### Styles Not Loading?
- Make sure `style.css` is in the same folder as `index.html`
- Check that the file is named exactly `style.css` (not `styles.css`)

### JavaScript Not Working?
- Make sure `script.js` is in the same folder as `index.html`
- Check browser console for errors
- Ensure Bootstrap JS is loading (check network tab)

## License

© 2024 SR Education. All rights reserved.

## Support

For issues or questions, contact rsadhu444@gmail.com

