const leftUrl = './data/columns.json';

const startFunc = async (monaco) => {
    const response = await fetch(leftUrl);
    if (!response.ok) {
        throw new Error(`Unable to load ${leftUrl}: ${response.status} ${response.statusText}`);
    }

    const jsonText = await response.text();
    const model = monaco.editor.createModel(
        jsonText,
        'json',
        monaco.Uri.parse('inmemory://monaco/columns.json')
    );

    return monaco.editor.create(document.getElementById('editor-left'), {
        model,
        automaticLayout: true,
        minimap: { enabled: false },
        formatOnPaste: true,
        formatOnType: true
    });
};

export default startFunc;
