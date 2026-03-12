import katex from 'katex';
import { useMemo } from 'react';

interface MathProps {
  tex: string;
  display?: boolean;
  className?: string;
}

const Math = ({ tex, display = false, className = '' }: MathProps) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        trust: true,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  if (display) {
    return (
      <div
        className={`katex-display overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
        dir="ltr"
      />
    );
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
      dir="ltr"
      style={{ display: 'inline-block' }}
    />
  );
};

export default Math;
