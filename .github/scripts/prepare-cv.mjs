import {readFileSync, writeFileSync} from 'node:fs';

// Only in the temporary clone: remove the orphan inner-list closing command
// in the English template when the inner lists are commented out.
const tex = readFileSync('main.tex', 'utf8');
const duplicate = /^\\resumeItemListEnd\s+(?=\\resumeSubHeadingListEnd\s+\\section\{\\textbf\{Publications\})/m;
const match = duplicate.exec(tex);
if (match) {
  const sections = tex.slice(0, match.index).split(/^\\resumeSubHeadingListStart\s*$/m);
  if (sections.length > 1 && !/^\s*\\resumeItemListStart/m.test(sections.at(-1))) {
    writeFileSync('main.tex', tex.replace(duplicate, ''));
  }
}
