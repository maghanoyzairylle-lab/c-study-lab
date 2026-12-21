'use strict';

const requiredKeywords = new Set(['while', 'do-while', 'for', 'break', 'continue', 'switch']);

function includesRequiredConstruct(files, required) {
  if (!requiredKeywords.has(required)) return undefined;
  // This is a source hint. Comments and literals cannot satisfy a requirement.
  return Object.entries(files).filter(([name]) => name.endsWith('.c')).some(([, source]) => {
    const tokens = source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/g, ' ')
      .match(/[A-Za-z_]\w*|[(){};]/g) || [];
    if (required === 'do-while') return tokens.includes('do') && tokens.includes('while');
    if (required !== 'while') return tokens.includes(required);
    return tokens.some((token, index) => {
      if (token !== 'while' || tokens[index + 1] !== '(') return false;
      let depth = 1, i = index + 2;
      while (i < tokens.length && depth) {
        if (tokens[i] === '(') depth++;
        if (tokens[i] === ')') depth--;
        i++;
      }
      return depth === 0 && tokens[i] !== ';';
    });
  });
}
