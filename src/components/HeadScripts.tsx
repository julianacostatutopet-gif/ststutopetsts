import { useEffect, useState } from 'react';
import { BlogService } from '../services/blogService';

/**
 * Componente para injetar scripts e meta tags dinamicamente no <head>
 */
export default function HeadScripts() {
  const [html, setHtml] = useState('');

  useEffect(() => {
    // Busca os scripts salvos nas configurações
    BlogService.getSettings().then(data => {
      if (data) {
        const head = data.find((s: any) => s.key === 'head_scripts');
        if (head && head.value) {
          setHtml(head.value);
        }
      }
    });
  }, []);

  useEffect(() => {
    if (!html) return;

    // Container temporário para parsear os elementos
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html');
    const nodes = Array.from(doc.body.firstChild?.childNodes || []);
    
    const addedElements: any[] = [];

    nodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as HTMLElement;
        const tag = element.tagName.toLowerCase();
        let newEl: any;

        if (tag === 'script') {
          newEl = document.createElement('script');
          // Copia atributos (async, src, etc)
          Array.from(element.attributes).forEach(attr => {
            newEl.setAttribute(attr.name, attr.value);
          });
          newEl.innerHTML = element.innerHTML;
        } else if (tag === 'meta') {
          newEl = document.createElement('meta');
          Array.from(element.attributes).forEach(attr => {
            newEl.setAttribute(attr.name, attr.value);
          });
        } else if (tag === 'link') {
          newEl = document.createElement('link');
          Array.from(element.attributes).forEach(attr => {
            newEl.setAttribute(attr.name, attr.value);
          });
        }

        if (newEl) {
          document.head.appendChild(newEl);
          addedElements.push(newEl);
        }
      }
    });

    // Cleanup: Remove os elementos injetados ao desmontar o componente
    return () => {
      addedElements.forEach(el => {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
    };
  }, [html]);

  return null; // Este componente não renderiza nada visualmente
}
