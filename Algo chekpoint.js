function analyzeSentence() {
    let sentence = document.getElementById("sentence").value;

    let length = 0;
    let words = 1;
    let vowels = 0;

    let i = 0;
    let c = sentence[i];

    while (c !== '.' && i < sentence.length) {
        length++;

        if (
            c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u' ||
            c === 'A' || c === 'E' || c === 'I' || c === 'O' || c === 'U'
        ) {
            vowels++;
        }

        if (c === ' ') {
            words++;
        }

        i++;
        c = sentence[i];
    }

    if (c === '.') {
        length++;
    }

    document.getElementById("result").innerHTML =
        "Length: " + length + "<br>" + "<br>" +
        "Words: " + words + "<br>" + "<br>" +
        "Vowels: " + vowels;
}

