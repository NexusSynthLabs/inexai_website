import 'react';

// Allow CSS custom properties (e.g. style={{ '--d': '.06s' }}) in style props.
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
