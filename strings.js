function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("Hello, World!"));


function isPalindrome(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return str === reversed;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));


function getFirstWord(sentence) {
    let firstWord = "";

    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] === " ") break;

        firstWord += sentence[i];
    }

    return firstWord;
}

console.log(getFirstWord("Hello, World!"));


function replaceSpaces(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        result += str[i] === " " ? "-" : str[i];
    }

    return result;
}

console.log(replaceSpaces("Hello World from JavaScript"));


function splitIntoWords(sentence) {
    let words = [];
    let currentWord = "";

    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] === " ") {
            if (currentWord !== "") {
                words.push(currentWord);
                currentWord = "";
            }
        } else {
            currentWord += sentence[i];
        }
    }

    if (currentWord) {
        words.push(currentWord);
    }

    return words;
}

console.log(splitIntoWords("This is JavaScript"));


function capitalizeWords(str) {
    let result = "";
    let capitalizeNext = true;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
            result += " ";
            capitalizeNext = true;
        } else if (capitalizeNext) {
            result += str[i].toUpperCase();
            capitalizeNext = false;
        } else {
            result += str[i];
        }
    }

    return result;
}

console.log(capitalizeWords("hello world from javascript"));


function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

console.log(reverseString("JavaScript"));


function countCharacter(str, char) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            count++;
        }
    }

    return count;
}

console.log(countCharacter("hello world", "o"));


function removeNonAlphanumeric(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (
            (str[i] >= "a" && str[i] <= "z") ||
            (str[i] >= "A" && str[i] <= "Z") ||
            (str[i] >= "0" && str[i] <= "9")
        ) {
            result += str[i];
        }
    }

    return result;
}

console.log(removeNonAlphanumeric("Hello, World! 123."));


function startsAndEndsSame(str) {
    if (str.length === 0) return false;

    return str[0] === str[str.length - 1];
}

console.log(startsAndEndsSame("radar"));
console.log(startsAndEndsSame("hello"));