export const dynamic = 'force-static';

// Lets every search engine in.
export default function robots() {
  return { rules: { userAgent: '*', allow: '/' } };
}
