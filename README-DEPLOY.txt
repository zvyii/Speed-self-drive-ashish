SPEED SELF DRIVE CAR RENTAL — WEBSITE SETUP GUIDE
Design & Developed by www.zvyii.com
===================================================

1) SET YOUR DOMAIN (important for SEO)
   All pages, sitemap.xml and robots.txt use this address:
       https://www.speedselfdrivecarrental.in
   If your domain is different, open the folder in VS Code and use
   Find & Replace in all files (Ctrl+Shift+H) to put in your domain.

2) UPLOAD / HOSTING
   Upload the whole folder as it is (Netlify, Vercel, Hostinger, cPanel, etc.).
   The installable app (install popup) only works on HTTPS. Most hosts give free SSL.

3) GOOGLE SEARCH CONSOLE
   Add the site at search.google.com/search-console, then submit "sitemap.xml"
   under Sitemaps. Also add the website link to your Google Business Profile.

4) PRICES AND PLANS
   All car prices are in app.js, in the list called CARS. For each car:
     p  = headline price (24 hrs), o = crossed-out price
     pl.d = 24 hrs plans [Base 150 km, Average 300 km, Enormous 450 km]
     pl.h = 12 hrs plans [Base 90 km, Average 150 km, Enormous 240 km]
   The car pages (cars/*.html) also show the price tables as plain text for Google,
   so after changing a price, update the table on that car's page too.

5) WEB APP (PWA)
   - Android / Chrome: an "Install app" popup appears 3–4 seconds after opening the site.
   - iPhone (Safari): the popup shows the "Share > Add to Home Screen" steps.
   - There is also an "Install app" link in the menu and the footer.
   - After changing any file, raise VERSION in sw.js (for example speed-v1.2.1)
     so installed phones get the new version.

6) CAR PHOTOS
   Put your own photos in the images/ folder (file names are listed in images/README.txt).
