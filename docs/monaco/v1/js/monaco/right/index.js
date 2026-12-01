const rightUrl = "./data/data.json";

const startFunc = async () => {
    const response = await fetch(rightUrl);
    const jsonText = await response.text();

    const editorLeft = monaco.editor.create(document.getElementById('editor-right'), {
        value: jsonText,
        language: 'json',
        automaticLayout: true
    });

    return editorLeft;
};

export default startFunc;