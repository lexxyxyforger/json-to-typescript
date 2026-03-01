import JsonToTS from 'json-to-ts';

export function convertJsonToTs(jsonString: string): string {
  if (!jsonString.trim()) return '';
  try {
    const parsed: unknown = JSON.parse(jsonString);
    return JsonToTS(parsed).join('\n\n');
  } catch {
    throw new Error('Input bukan JSON valid. Gunakan mode JSON di panel kanan untuk convert dari Interface.');
  }
}

export function convertJsonToJs(jsonString: string): string {
  if (!jsonString.trim()) return '';
  try {
    const parsed: unknown = JSON.parse(jsonString);
    return `const data = ${JSON.stringify(parsed, null, 2).replace(/"([a-zA-Z_$][0-9a-zA-Z_$]*)":/g, '$1:')};`;
  } catch {
    throw new Error('Input bukan JSON valid.');
  }
}

export function convertAnyToJson(input: string): string {
  if (!input.trim()) return '';
  try {
    try {
      return JSON.stringify(JSON.parse(input), null, 2);
    } catch {
      let cleaned = input
        .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '')
        .replace(/(interface|type)\s+\w+\s*(=)?\s*\{/g, '{')
        .replace(/(const|let|var)\s+\w+[:\s\w]*=\s*/g, '')
        .replace(/\? :/g, ':')
        .replace(/;/g, ',')
        .replace(/'/g, '"')
        .replace(/:\s*string/g, ': "string"')
        .replace(/:\s*number/g, ': 0')
        .replace(/:\s*boolean/g, ': true')
        .replace(/:\s*(any|unknown|object|void)/g, ': null')
        .replace(/:\s*([A-Z]\w+)/g, ': {}')
        .replace(/([{,]\s*)([a-zA-Z0-9_$]+)\s*:/g, '$1"$2":')
        .replace(/,\s*([\]}])/g, '$1')
        .trim();

      const startIndex = cleaned.indexOf('{');
      const endIndex = cleaned.lastIndexOf('}');
      
      if (startIndex !== -1 && endIndex !== -1) {
        cleaned = cleaned.substring(startIndex, endIndex + 1);
      }

      const parsed = JSON.parse(cleaned);
      return JSON.stringify(parsed, null, 2);
    }
  } catch {
    throw new Error('Gagal mendeteksi format. Pastikan Interface/Object memiliki kurung kurawal { } yang lengkap.');
  }
}