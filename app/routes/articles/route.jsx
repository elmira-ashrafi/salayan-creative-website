import { Outlet } from '@remix-run/react';
import { MDXProvider } from '@mdx-js/react';
import { Post, postMarkdown } from '~/layouts/post';
import { baseMeta } from '~/utils/meta';

export function meta() {
  return baseMeta({ 
    title: 'Articles', 
    description: 'Technical articles about design and development', 
    prefix: '' 
  });
}

export default function Articles() {
  // In SPA mode, article data will be embedded in the MDX files
  const frontmatter = {
    title: 'Article',
    abstract: 'An interesting article',
    date: new Date().toISOString(),
    banner: '',
  };
  const timecode = '00:05:00:00';

  return (
    <MDXProvider components={postMarkdown}>
      <Post {...frontmatter} timecode={timecode}>
        <Outlet />
      </Post>
    </MDXProvider>
  );
}
