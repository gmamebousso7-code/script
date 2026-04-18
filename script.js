// --- FONCTIONS DE CHAÎNES ---

// 1. Inverser une chaîne
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 2. Compter les caractères
function countCharacters(str) {
    return str.length;
}

// 3. Mise en majuscule de la première lettre de chaque mot
function capitalizeWords(sentence) {
    return sentence.split(" ").map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
}

// --- FONCTIONS DE TABLEAU ---

// 4. Trouver le maximum et le minimum
function findMax(arr) {
    return Math.max(...arr);
}
function findMin(arr) {
    return Math.min(...arr);
}

// 5. Somme d'un tableau
function sumArray(arr) {
    return arr.reduce((acc, curr) => acc + curr, 0);
}

// 6. Filtrer un tableau (Exemple : garde les éléments qui sont supérieurs à 10)
function filterArray(arr) {
    return arr.filter(num => num > 10);
}

// --- FONCTIONS MATHÉMATIQUES ---

// 7. Factorielle
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// 8. Vérification des nombres premiers
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// 9. Suite de Fibonacci
function fibonacci(n) {
    let fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib.slice(0, n);
}
