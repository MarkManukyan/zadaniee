import read from './reader.js';
import json from './parser.js';

export default class GameSavingLoader {
  static load() {
    return read()
      .then(data => json(data))
      .then(stringData => JSON.parse(stringData))
      .catch(error => {
        throw new Error(`Ошибка загрузки: ${error.message}`);
      });
  }
}
