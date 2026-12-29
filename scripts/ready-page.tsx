// Used only by the build (vite.config.ts): writes the words of each page into its file,
// so Google and other readers that do not run code can read them.
import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import App from '../App';
import { setBuiltPath } from '../components/route';

export async function readyPage(path: string): Promise<string> {
  setBuiltPath(path);
  const { prelude } = await prerenderToNodeStream(<App />, { progressiveChunkSize: Number.MAX_SAFE_INTEGER } as any);
  let html = '';
  for await (const part of prelude) html += part;
  // The dots of the map are drawing, not words: the site draws them itself
  return html.replace(/<link rel="preload"[^>]*>/g, '').replace(/ d="[^"]{3000,}"/g, '');
}
