// Test data
const animals = ['cheetah', 'dog', 'cat', 'dodobird', 'bear', 'dolphin'];
const numbers = [22, 15, 1114, 416, 37, 4];
const alumni = [
  { name: 'Ana', job: 'UBS', language: 'JavaScript', age: 24 },
  { name: 'Stephanie', job: 'JPMorgan', language: 'JavaScript', age: 25 },
  { name: 'Devonte', job: 'SqaureSpace', language: 'JavaScript', age: 27 },
  { name: 'Cielo', job: 'NYT', language: 'JavaScript', age: 25 },
  { name: 'Randy', job: 'Palo Alto', language: 'JavaScript', age: 23 },
  { name: 'Azim', job: ' UBS', language: 'JavaScript', age: 25 },
  { name: 'Melissa', job: 'NYT', language: 'JavaScript', age: 27 },
];

// Questions 1-7 (using animals array)
const pluralize = (arr) => {                // 1
  return arr.map(word => word + 's');
};

const uppercase = (arr) => {                // 2
  return arr.map(word => word[0].toUpperCase() + word.slice(1));
};

const longWords = (arr) => {
  return arr.filter(word => word.length > 3)
};

const oddLength = (arr) => {
  return arr.filter(word => word.length % 2 !== 0);
};

const longToShort = (arr) => {
  return arr.slice().sort((a, b) => b.length - a.length);
};

const noVowel = (arr) => {
  return arr.map(word => word.replace(/[aeiou]/gi, 'x'));
};

const allFour = (arr) => {
  return arr.every(word => word.length === 4);
};
// Questions 8-9 (using numbers array)

const sum = (arr) => {
  return arr.reduce((total, num) => total + num, 0);
};

const evenNumbers = (arr) => {
  return arr.filter(num => num % 2 === 0);
};
// Questions 10-15 (using alumni array)
const oddJob = (arr) => {
  return arr.filter(person => person.job.length % 2 !== 0);
}

const updateLanguage = (arr) => {
  return arr.map(obj => obj.language === 'JavaScript' ? { ...obj, language: 'ES6' } : obj);
};

const orderedAlumni = (arr) => {
  return arr.slice().sort((a, b) => b.age - a.age);
};


const averageAge = (arr) => {
  const total = arr.reduce((sum, person) => sum + person.age, 0);
  return Math.round(total / arr.length);
};

const ninetiesBabies = (arr) => {
  return arr.filter(person => person.age > 25);
};

const allUseJavaScript = (arr) => {
  return arr.every(person => person.language === 'JavaScript');
};
//Transform items	map()
//Select items	filter()
//Combine into one value	reduce()
//Check all items	every()
//Sort items	sort()
//
// Test the functions
console.log('=== Testing with animals array (Questions 1-7) ===');
console.log('1. pluralize:', pluralize(animals));
console.log('2. uppercase:', uppercase(animals));
console.log('3. longWords:', longWords(animals));
console.log('4. oddLength:', oddLength(animals));
console.log('5. longToShort:', longToShort(animals));
console.log('6. noVowel:', noVowel(animals));
console.log('7. allFour:', allFour(animals));

console.log('\n=== Testing with numbers array (Questions 8-9) ===');
console.log('8. sum:', sum(numbers));
console.log('9. evenNumbers:', evenNumbers(numbers));

console.log('\n=== Testing with alumni array (Questions 10-15) ===');
console.log('10. oddJob:', oddJob(alumni));
console.log('11. updateLanguage:', updateLanguage(alumni));
console.log('12. orderedAlumni:', orderedAlumni(alumni));
console.log('13. averageAge:', averageAge(alumni));
console.log('14. ninetiesBabies:', ninetiesBabies(alumni));
console.log('15. allUseJavaScript:', allUseJavaScript(alumni));

// Export functions for testing
module.exports = {
  pluralize,
  uppercase,
  longWords,
  oddLength,
  longToShort,
  noVowel,
  allFour,
  sum,
  evenNumbers,
  oddJob,
  updateLanguage,
  orderedAlumni,
  averageAge,
  ninetiesBabies,
  allUseJavaScript,
};
