export const downloadWorkspace = (filename: string, data: string): void => {
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.uqsp') ? filename : `${filename}.uqsp`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const uploadWorkspace = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.uqsp,application/json';
    input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (!file) {
            reject(new Error("No file selected"));
            return;
        }
        const reader = new FileReader();
        reader.onload = (re) => resolve(re.target?.result as string);
        reader.onerror = () => reject(new Error("File read error"));
        reader.readAsText(file);
    };
    input.click();
  });
};
