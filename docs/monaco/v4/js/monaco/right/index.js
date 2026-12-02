const rightUrl = './data/data.json';

const startFunc = async (monaco) => {
    const response = await fetch(rightUrl);
    if (!response.ok) {
        throw new Error(`Unable to load ${rightUrl}: ${response.status} ${response.statusText}`);
    }

    const jsonText = await response.text();
    const model = monaco.editor.createModel(
        jsonText,
        'json',
        monaco.Uri.parse('inmemory://monaco/data.json')
    );

    return monaco.editor.create(document.getElementById('editor-right'), {
        model,
        automaticLayout: true,
        minimap: { enabled: false },
        formatOnPaste: true,
        formatOnType: true
    });
};

export default startFunc;
