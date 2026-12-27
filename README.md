# Betta — V7 four-page edition

Upload all extracted files to the existing GitHub repository root, replacing matching files. Delete the old portfolio.html, portfolio.js, projects-data.js, blog-data.js and portfolio-detail.webp from GitHub (uploads do not delete old files). Netlify redirects legacy portfolio URLs to Services. No build command; publish directory `.`; branch `main`. Enable Netlify form detection and configure email notifications, then test submissions.

Pages: Home, About, Services, Contact. Slideshow and original design retained. Promotional images include generated concepts, not verified company projects. Generated imagery is promotional, not a record of completed company projects. Verify publishing rights for supplied photos before launch.

## V8 update
Expanded all ten services, reduced vertical spacing, added service navigation, delivery approach and quotation guidance. Revised company-specific privacy copy; review it against actual company practices before launch.

## V9 update
Removed decorative section labels, redundant headings above headings and hero editorial stamps. Retained slideshow controls, substantive copy, accessibility text and image provenance notice.

## V11
Updated Related Companies descriptions; added the independent Architectural Motion Study to the homepage. Upload all files to the existing GitHub repository root.

V12: Removed visible slideshow counters and controls. Animations autoplay in view, pause on hover, respect reduced motion, and retain a keyboard-focus-only pause/play control.

V13: Added clickable company email and telephone to all four page footers and the Contact page. Removed the two requested privacy subsections. Configure Netlify submission notifications to bettabusinesscll@yahoo.com; publishing the email does not automatically configure notifications.

## V19 deployment
Upload all extracted files to repository root on main, including new site-v19.css and site-v19.js. First fold starts about 2.2 seconds after the hero becomes visible, then repeats every 4.5 seconds. Reduced-motion preferences disable automatic motion.

V20: Updated company email and three international-format telephone links across all four pages. Update Netlify form notification recipient separately.

V21: Email and telephone outline icons added to all footer contact links and the Contact page. Stylesheet: site-v21.css.

## V22: Rotating Earth
The homepage's animated sheet graphic beside the photo slideshow has been replaced by a full-colour rotating, tilted globe with a copper orbital ring. The globe uses a local, stylised map texture derived from QGIS's bundled world cartography; no network requests, framework or additional build step are required. The texture is embedded in globe-v22.js for local preview, and globe-static.webp serves as a non-JavaScript fallback. Existing slideshow, four pages, architectural motion study, contact details and Netlify form remain unchanged. Upload all extracted files, including site-v22.css, site-v22.js, globe-v22.js and globe-static.webp, to GitHub's repository root.

## V23: Architecture in Motion
The approved transparent architectural sculpture replaces the globe in the homepage slideshow side panel. Its restrained perspective drift, subtle lift and clipped metallic sheen coordinate with the slideshow and respect reduced-motion settings. The effect uses CSS transforms on a single rendered image, not a separate 3D model. The panel inherits the current slideshow colour and has no separate image background. Upload all extracted files to the existing GitHub repository root, including site-v23.css, site-v23.js and both architectural-sculpture WebP files. The V22 globe files are no longer required.

## V24: Fully rotating architectural sculpture
The V23 still artwork is replaced by a newly modelled 3D sculpture inspired by the approved concept, rendered from 96 different angles into a transparent looping animated WebP (sculpture-turntable.webp) with a static fallback. The current slide colour shows through the transparent background. The animation starts when the slideshow is visible, pauses with the existing keyboard-accessible controls, and uses the still in reduced-motion mode. Upload all extracted files at repository root, including site-v24.css, site-v24.js, sculpture-turntable.webp and sculpture-turntable-still.webp. No framework, server rendering or WebGL is necessary to play the animation.

V32: Two WebGL architectural sculptures with physically based materials and independent moving elements. Three.js is loaded from jsDelivr; internet access and WebGL required. Static fallback illustrations remain if unavailable.

V33: hero model replaced by an architectural armillary globe; Nexus model unchanged. Mobile hero canvas capped at 44vw / 180px. Browser rendering not tested.

V34: replaced the two service-page illustrations with newly generated illustrative photography for Procurement & Logistics and Government & International Contracts, including responsive WebP variants. The scenes are conceptual and not photographs of actual Betta staff, clients, officials or contracts. Other website content and animations are unchanged.

V35: replaced the homepage Government & international contracts card artwork and About page Built around your requirements illustration with two separately generated conceptual photographs and responsive WebP variants. These fictional scenes are not representations of actual employees, clients, officials or Betta contracts. All V34 Services page imagery and other functionality remain unchanged.

V36: replaced both V35 human-centred images with separate newly generated object-only still-life images: a government and international contracts desk composition on Home, and a physical architectural planning model on About. Removed the four unused V35 image variants from this package; V34 service photography and all other website content and functionality remain unchanged. Images are conceptual, not records of actual Betta facilities or contracts.

V37: Construction & infrastructure on Services now displays the complete roadworks image at its natural portrait aspect ratio, filling its responsive column width rather than being constrained to a short fixed-height frame. Added responsive image selection using the existing files. Other sections, images and animations are unchanged.

V38: reduced the roadworks photograph to a maximum height of 340px on desktop and 265px on mobile, preserving the full portrait frame and centring it to better match neighbouring service images. No other imagery or content was changed.

V39: slightly enlarged the Construction & infrastructure photograph from a maximum of 340px to 390px on desktop and 265px to 300px on mobile while preserving its full portrait composition. Other website content unchanged.
