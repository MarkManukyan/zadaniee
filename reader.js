export default function read() {
<<<<<<< HEAD
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = '{"id": 9, "created": 1546300800, "userInfo": {"id": 1, "name": "Наёмный убийца", "level": 10, "points": 2000}}';
      const buffer = new ArrayBuffer(data.length * 2);
      const bufferView = new Uint16Array(buffer);
      for (let i = 0; i < data.length; i++) {
        bufferView[i] = data.charCodeAt(i);
      }
      resolve(buffer);
    }, 1000);
  });
=======
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';
            return (input => {
                const buffer = new ArrayBuffer(input.length * 2);
                const bufferView = new Uint16Array(buffer);
                for (let i = 0; i < input.length; i++) {
                    bufferView[i] = input.charCodeAt(i);
                }
                resolve(buffer);
            })(data);
        }, 1000);
    });
>>>>>>> a7c051a32560a37695112ea30bbec11480e2f8d5
}
