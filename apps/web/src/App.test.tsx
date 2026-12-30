import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('foundation page', () => {
  it('introduces the civilian scheduling scope in Hebrew', () => {
    expect(renderToStaticMarkup(<App />)).toContain('סידורי עבודה אזרחיים');
  });
});
