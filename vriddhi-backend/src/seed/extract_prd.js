const fs = require('fs');
const readline = require('readline');
const path = require('path');

const logPath = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\99f4a991-d577-4d0d-852a-0729081766f7\\.system_generated\\logs\\transcript_full.jsonl';
const outputPath = 'c:\\Users\\HP\\Desktop\\Pathology website\\prd.md';

const rl = readline.createInterface({
  input: fs.createReadStream(logPath),
  crlfDelay: Infinity
});

rl.on('line', (line) => {
  try {
    const obj = JSON.parse(line);
    if (obj.type === 'USER_INPUT' && obj.content && obj.content.includes('VRIDDHI PATHOLOGY LABORATORY')) {
      const prdText = obj.content;
      fs.writeFileSync(outputPath, prdText, 'utf8');
      console.log('Successfully extracted PRD to ' + outputPath);
      rl.close();
      process.exit(0);
    }
  } catch (e) {
    console.error('Error parsing JSON line:', e);
  }
});

rl.on('close', () => {
  console.log('Finished reading file without finding target PRD.');
});
