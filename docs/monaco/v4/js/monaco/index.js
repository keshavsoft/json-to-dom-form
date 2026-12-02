import startMonaco from '../loadMonaco.js';
import leftLoad from './left/index.js';
import rightLoad from './right/index.js';

const startFunc = async () => {
    const monaco = startMonaco();

    const [editorLeft, editorRight] = await Promise.all([
        leftLoad(monaco),
        rightLoad(monaco)
    ]);

    return { editorLeft, editorRight };
};

export default startFunc;
