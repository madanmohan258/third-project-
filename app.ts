function displayData<T>(data: T): T {
    return data;
}

const result1 = displayData<string>("GeeksforGeeks");
const result2 = displayData<string>("Hello World!");
const result3 = displayData<number>(1234567890);

console.log(result1);
console.log(result2);
console.log(result3);
