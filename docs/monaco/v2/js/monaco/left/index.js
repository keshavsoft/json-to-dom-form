const leftUrl = "./data/columns.json";

const startFunc = async () => {
    const response = await fetch(leftUrl);
    const jsonText = await response.text();

    const editorLeft = monaco.editor.create(document.getElementById('editor-left'), {
        value: jsonText,
        language: 'json',
        automaticLayout: true
    });

    return editorLeft;
};

export default startFunc;