import read from './reader.js';
import json from './parser.js';

export default class GameSavingLoader {
    static load() {
        return read()
            .then(data => json(data))
            .then(parsedData => {
                console.log('Данные перед JSON.parse:', parsedData); // отладка
                return JSON.parse(parsedData);
            });
    }
}
