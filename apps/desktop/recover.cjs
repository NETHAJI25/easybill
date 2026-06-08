const fs = require('fs');
const path = 'C:/Users/sakth/.gemini/antigravity-ide/brain/881b5414-873a-487e-a4e0-b4db6b293a9b/.system_generated/logs/transcript.jsonl';

const lines = fs.readFileSync(path, 'utf8').split('\n');
for (const line of lines) {
  if (!line) continue;
  try {
    const data = JSON.parse(line);
    if (data.content && typeof data.content === 'string' && data.content.includes('dashboard.css') && data.content.includes('Total Lines: 1379')) {
      const contentStr = data.content;
      const startMarker = "The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.\n";
      const idx = contentStr.indexOf(startMarker);
      if (idx !== -1) {
        let cssLines = contentStr.substring(idx + startMarker.length).split('\n');
        let cssCode = cssLines.map(l => {
          const match = l.match(/^\d+: (.*)$/);
          return match ? match[1] : l;
        }).join('\n');
        
        // clean up end marker if present
        const endMarkerIdx = cssCode.indexOf('\nThe above content shows the entire');
        if (endMarkerIdx !== -1) {
          cssCode = cssCode.substring(0, endMarkerIdx);
        }
        
        fs.writeFileSync('d:/Origen/Easybill/apps/desktop/src/dashboard.css', cssCode);
        console.log('Restored dashboard.css! Length:', cssCode.length);
        process.exit(0);
      }
    }
  } catch (e) {}
}

// Second pass: maybe it's in tool_calls array
for (const line of lines) {
  if (!line) continue;
  try {
    const data = JSON.parse(line);
    if (data.tool_calls && Array.isArray(data.tool_calls)) {
      for (const call of data.tool_calls) {
        if (call.response && typeof call.response === 'string' && call.response.includes('dashboard.css') && call.response.includes('Total Lines: 1379')) {
          const contentStr = call.response;
          const startMarker = "The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.\n";
          const idx = contentStr.indexOf(startMarker);
          if (idx !== -1) {
            let cssLines = contentStr.substring(idx + startMarker.length).split('\n');
            let cssCode = cssLines.map(l => {
              const match = l.match(/^\d+: (.*)$/);
              return match ? match[1] : l;
            }).join('\n');
            
            const endMarkerIdx = cssCode.indexOf('\nThe above content shows the entire');
            if (endMarkerIdx !== -1) {
              cssCode = cssCode.substring(0, endMarkerIdx);
            }
            
            fs.writeFileSync('d:/Origen/Easybill/apps/desktop/src/dashboard.css', cssCode);
            console.log('Restored dashboard.css from tool_calls! Length:', cssCode.length);
            process.exit(0);
          }
        }
      }
    }
  } catch (e) {}
}

console.log('Could not find dashboard.css in any message or tool call.');
