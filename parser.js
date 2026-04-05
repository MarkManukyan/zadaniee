export default function json(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const uint16Array = new Uint16Array(data);
                let str = '';
                for (let i = 0; i < uint16Array.length; i++) {
                    const charCode = uint16Array[i];
                    if (charCode === 0) break;
                    str += String.fromCharCode(charCode);
                }
                resolve(str);
            } catch (error) {
                reject(new Error(`Ошибка парсинга ArrayBuffer: ${error.message}`));
            }
        }, 500);
    });
}
