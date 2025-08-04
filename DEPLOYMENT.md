# Static Site Deployment Guide

This Next.js application has been configured for static export, making it suitable for deployment on static hosting platforms like Netlify, Vercel, or any web server.

## Static Export Configuration

The project is now configured with:
- `output: 'export'` in `next.config.js`
- Static generation for all pages including dynamic routes
- Automated build and packaging process

## Build Commands

### Local Development
```bash
npm run dev
```

### Static Export
```bash
npm run build:static
```
or
```bash
npm run export
```

### Build Script (for CI/CD)
```bash
./build.sh
```

## Output Structure

After running the build:
- `out/` - Contains the static export files
- `deploy/` - Copy of static files ready for deployment
- `static-deployment.zip` - ZIP file ready for manual upload

## Deployment Options

### Netlify (Automated)
1. Connect your repository to Netlify
2. Set build command to: `./build.sh`
3. Set publish directory to: `out`
4. Deploy

### Manual Deployment
1. Run `npm run build:static`
2. Upload the contents of `out/` directory to your web server
3. Or upload `static-deployment.zip` and extract on server

### Features Supported in Static Export

✅ All pages pre-rendered as static HTML
✅ Dynamic routes (artwork/[id]) with generateStaticParams
✅ Client-side navigation with Next.js router
✅ Image optimization (unoptimized for compatibility)
✅ CSS and JavaScript bundling
✅ Responsive design and animations
✅ Form handling (client-side)

### Limitations

❌ Server-side API routes (none used in this project)
❌ Server-side rendering (SSR)
❌ Incremental Static Regeneration (ISR)
❌ Server actions

## File Sizes

- Static export: ~3.0MB
- Deployment ZIP: ~756KB (compressed)
- Total pages: 19 (including dynamic routes)

## Browser Compatibility

The static export is compatible with all modern browsers and can be served from any web server or CDN.
