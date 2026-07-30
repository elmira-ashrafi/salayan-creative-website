import { useRouteError } from '@remix-run/react';
import { Error } from '~/layouts/error';
import { useEffect } from 'react';
import { useNavigate } from '@remix-run/react';

export const meta = () => {
  return [{ title: '404 | Redacted' }];
};

export default function NotFound() {
  const navigate = useNavigate();
  
  useEffect(() => {
    // In SPA mode, show 404 page
  }, []);

  const error = {
    status: 404,
    statusText: 'Not found',
    data: null,
  };

  return <Error error={error} />;
}

export function ErrorBoundary() {
  const error = useRouteError();

  return <Error error={error} />;
}
