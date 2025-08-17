// import { DATA } from "./07-harry-potter/07-harry-potter.js";

// const articles = ["the", "an", "a", "of", "than", "harry", "voldemort"];

// class WordCounter {
//   constructor(text) {
//     this.text = text;
//     this.wordCounts = {};
//     this.processText();
//   }

//   processText() {
//     const words = this.text.toLowerCase().match(/\b\w+\b/g);
//     if (words) {
//       for (const word of words) {
//         this.wordCounts[word] = (this.wordCounts[word] || 0) + 1;
//       }
//     }
//   }

//   count(word) {
//     return this.wordCounts[word.toLowerCase()] || 0;
//   }

//   countMultiple(wordsArray) {
//     const results = {};
//     for (const word of wordsArray) {
//       results[word] = this.count(word);
//     }
//     return results;
//   }

//   countParagraphs() {
//     // Count paragraphs based on two or more consecutive newlines
//     const paragraphs = this.text.trim().split(/\n\s*\n/);
//     return paragraphs.length;
//   }
// }

// // Example usage:
// export function wordC() {
//   const counter = new WordCounter(DATA);
//   const counts = counter.countMultiple(articles);

//   for (const [word, count] of Object.entries(counts)) {
//     console.log(`The word "${word}" appears ${count} times.`);
//   }
//   console.log(`The number of paragraphs is ${counter.countParagraphs()}.`);
// }

// import { DATA } from "./07-harry-potter/07-harry-potter.js";

// const articles = ["the", "an", "a", "of", "than", "harry", "voldemort"];

// class WordCounter {
//   constructor(text) {
//     this.text = text;
//     this.wordCounts = {};
//     this.wordList = [];
//     this.processText();
//   }

//   processText() {
//     const words = this.text.toLowerCase().match(/\b\w+\b/g);
//     if (words) {
//       for (const word of words) {
//         this.wordCounts[word] = (this.wordCounts[word] || 0) + 1;
//       }
//       this.wordList = Object.entries(this.wordCounts).sort(
//         (a, b) => b[1] - a[1]
//       );
//     }
//   }

//   count(word) {
//     return this.wordCounts[word.toLowerCase()] || 0;
//   }

//   countMultiple(wordsArray) {
//     const results = {};
//     for (const word of wordsArray) {
//       results[word] = this.count(word);
//     }
//     return results;
//   }

//   countParagraphs() {
//     const paragraphs = this.text.trim().split(/\n\s*\n/);
//     return paragraphs.length;
//   }

//   averageWordsPerParagraph() {
//     const paragraphs = this.text.trim().split(/\n\s*\n/);
//     const totalWords = this.text.match(/\b\w+\b/g)?.length || 0;
//     return paragraphs.length > 0
//       ? (totalWords / paragraphs.length).toFixed(2)
//       : 0;
//   }

//   totalWords() {
//     let skipWords = articles;
//     let words = 0;
//     for (let i = 1; i < this.text.length; i++) {
//       words++;

//       if (skipWords === false) {
//         words++;
//       }
//     }
//     console.log(words);
//     this.count(DATA);
//     return words;
//   }
// }

// // Example usage:
// export function wordC() {
//   const counter = new WordCounter(DATA);
//   const counts = counter.countMultiple(articles);
//   // const totalWords = counter.totalWords();
//   // console.log(`${word} words - and: ${count}`);

//   for (const [word, count] of Object.entries(counts)) {
//     console.log(`The word "${word}" appears ${count} times.`);
//     console.log(`The Number of words "${word}" appears ${count} times.`);
//   }

//   console.log(`\nThe number of paragraphs is ${counter.countParagraphs()}.`);
//   console.log(
//     `Average words per paragraph: ${counter.averageWordsPerParagraph()}`
//   );
//   console.log("\nTop 10 most frequent words:");
//   counter
//     .getCachedWordList()
//     .slice(0, 10)
//     .forEach(([word, count]) => {});
// }

// wordC(DATA);
// let counter = new WordCounter(DATA);

import { DATA } from "./07-harry-potter/07-harry-potter.js";

const articles = [
  "the",
  "an",
  "a",
  "of",
  "than",
  "and",
  "in",
  "to",
  "his",
  "her",
  "he",
  "you",
  "was",
  "i",
  "that",
  "had",
  "it",
  "they",
  "but",
  "as",
  "at",
  "not",
  "with",
  "on",
  "said",
  "him",
  "her",
  "for",
  "we",
  "s",
  "she",
  "t",
  "what",
  "from",
  "have",
  "them",
  "be",
  "there",
  "all",
  "into",
  "up",
  "all",
  "out",
  "all",
  "up",
  "into",
  "were",
  "out",
  "so",
  "is",
  "who",
  "could",
];

class WordCounter {
  constructor(text) {
    this.text = text;
    this.wordCounts = {};
    this.wordList = [];
    this.processText();
  }

  processText() {
    const words = this.text.toLowerCase().match(/\b\w+\b/g);
    if (words) {
      for (const word of words) {
        this.wordCounts[word] = (this.wordCounts[word] || 0) + 1;
      }
      this.wordList = Object.entries(this.wordCounts).sort(
        (a, b) => b[1] - a[1]
      );
    }
  }

  count(word) {
    return this.wordCounts[word.toLowerCase()] || 0;
  }

  countMultiple(wordsArray) {
    const results = {};
    for (const word of wordsArray) {
      results[word] = this.count(word);
    }
    return results;
  }

  countParagraphs() {
    const paragraphs = this.text.trim().split(/\n\s*\n/);
    return paragraphs.length;
  }

  averageWordsPerParagraph() {
    const paragraphs = this.text.trim().split(/\n\s*\n/);
    const totalWords = this.text.match(/\b\w+\b/g)?.length || 0;
    return paragraphs.length > 0
      ? (totalWords / paragraphs.length).toFixed(2)
      : 0;
  }

  totalWords() {
    const words = this.text.match(/\b\w+\b/g);
    return words ? words.length : 0;
  }

  topWordsExcludingArticles(limit = 10) {
    return this.wordList
      .filter(([word]) => !articles.includes(word))
      .slice(0, limit);
  }
}

export function wordC() {
  const counter = new WordCounter(DATA);
  const counts = counter.countMultiple(articles);

  for (const [word, count] of Object.entries(counts)) {
    console.log(`The word "${word}" appears ${count} times.`);
  }

  console.log(`\nThe number of paragraphs is ${counter.countParagraphs()}.`);
  console.log(
    `Average words per paragraph: ${counter.averageWordsPerParagraph()}`
  );
  console.log(`Total number of words: ${counter.totalWords()}`);

  console.log("\nTop 10 most frequent words (excluding articles):");
  counter.topWordsExcludingArticles(10).forEach(([word, count], index) => {
    console.log(`${index + 1}. ${word} - ${count} times`);
  });
}

wordC();
