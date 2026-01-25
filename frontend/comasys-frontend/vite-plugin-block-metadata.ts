import type { Plugin } from 'vite';

/**
 * Vite plugin to block cloud metadata endpoints
 * Prevents false positives in security scans
 */
export function blockMetadataEndpoints(): Plugin {
  // Block cloud metadata endpoints - match common patterns
  const blockedPatterns = [
    /^\/opc\//i,
    /^\/latest\//i,
    /^\/metadata\//i,
    /^\/computeMetadata\//i,
    /^\/opc\/v1\/instance/i,
  ];
  
  return {
    name: 'block-metadata-endpoints',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0] || '';
        
        // Block cloud metadata endpoints
        if (blockedPatterns.some(pattern => pattern.test(path))) {
          res.writeHead(403, {
            'Content-Type': 'text/plain',
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
          });
          res.end('Forbidden: Cloud metadata endpoints are blocked');
          return;
        }
        
        next();
      });
    },
    configurePreviewServer(server) {
      // Must be first middleware to catch all requests
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0] || '';
        
        // Block cloud metadata endpoints
        if (blockedPatterns.some(pattern => pattern.test(path))) {
          res.writeHead(403, {
            'Content-Type': 'text/plain',
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
          });
          res.end('Forbidden: Cloud metadata endpoints are blocked');
          return;
        }
        
        next();
      });
    },
  };
}
