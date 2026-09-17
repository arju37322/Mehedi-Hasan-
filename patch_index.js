import fs from 'fs';

let code = fs.readFileSync('index.html', 'utf8');

const scriptStr = `
    <script>
      try {
        if (typeof window !== 'undefined') {
          const desc = Object.getOwnPropertyDescriptor(window, 'fetch');
          if (desc && !desc.writable && !desc.set) {
            const originalFetch = window.fetch;
            Object.defineProperty(window, 'fetch', {
              get: () => originalFetch,
              set: (val) => { console.warn('Ignored attempt to overwrite window.fetch'); },
              configurable: true
            });
          }
        }
      } catch (e) {}
    </script>
    <div id="root"></div>`;

code = code.replace('<div id="root"></div>', scriptStr);
fs.writeFileSync('index.html', code);
