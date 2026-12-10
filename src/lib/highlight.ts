export type Kind = 'almd' | 'output';
export type Token = { text: string; tone?: 'key' | 'str' | 'dim' | 'good' | 'bad' };

const rules: Record<Kind, [RegExp, Token['tone']][]> = {
  almd: [
    [/\/\/.*/y, 'dim'],
    [/"(?:[^"\\$]|\\.|\$(?!\{)|\$\{(?:[^{}"]|"[^"]*")*\})*"/y, 'str'],
    [/\b(?:effect fn|type|fn|let|var|for|in|match|if|then|else|import)\b/y, 'key'],
  ],
  output: [
    [/error(?:\[\w+\])?(?=:)/y, 'bad'],
    [/\b(?:REJECTED|REFUSED)\b/y, 'bad'],
    [/\b(?:ACCEPT|MATCH|CERTIFIED)\b/y, 'good'],
    [/\(machine-applicable[^)]*\)/y, 'good'],
    [/^\$ .*/y, 'dim'],
  ],
};

export function highlight(line: string, kind: Kind): Token[] {
  const tokens: Token[] = [];
  let plain = '';
  let at = 0;
  while (at < line.length) {
    let hit: Token | undefined;
    for (const [pattern, tone] of rules[kind]) {
      pattern.lastIndex = at;
      const found = pattern.exec(line);
      if (found) { hit = { text: found[0], tone }; break; }
    }
    if (hit) {
      if (plain) tokens.push({ text: plain });
      plain = '';
      tokens.push(hit);
      at += hit.text.length;
    } else {
      plain += line[at++];
    }
  }
  if (plain) tokens.push({ text: plain });
  return tokens;
}
