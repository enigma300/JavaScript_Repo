
// question 1
const myName = "Abiola"
const age = 26
const nationality = "Nigerian"

var sentence = `my name is ${myName} and i am ${age} years old and I'm a ${nationality}`
console.log(sentence)

// question 2
const juice_wrld = "lets be for real, if it wasnt for the pills, i wouldn't be here, but if i keep taking these pills i wont be here, yeah, i just told y'all my secret"
const lyricsUpper = juice_wrld.toUpperCase()
const lyricsLower = juice_wrld.toLowerCase()
console.log(lyricsLower)
console.log(lyricsUpper)

/// question 3
const myWord = "LIGHT"
const splitMyWord = myWord.split("")  // this gives an array of the string individual letters
const reverseArray = splitMyWord.reverse()
const joinArray = reverseArray.join("")
console.log(joinArray)

// question 4
const soap = 1700
const sponge = 250
const dettol = 1800

const total = soap + sponge + dettol
const msg = `the total cost of everything you bought which are ${soap}, ${sponge} and ${dettol} is ${total}`
console.log(msg)

// question 5
const testScore1 = 20
const testScore2 = 28
const testScore3 = 15
const testScore4 = 21
const testScore5 = 11

const scoreAverage = (testScore1 + testScore2 + testScore3 + testScore4 + testScore5) / 5
const result = `the average score of the 5 students is ${scoreAverage}`
console.log(result)

// question 6 
const favFood = ["beans", "pounded yam", "milkshake", "sharwarma", "african salad"]
const firstItem = favFood[0]
const lastItem = favFood[4]
console.log(firstItem)
console.log(lastItem)

// question 7
favFood.push("pap & beans")   // add to the end of the list
favFood.unshift("peppered snail, goat meat & gizzard") // adds to the list beginning
console.log(favFood)

// question 8 9 & 10
const jss1Names = ["japan high school", "esan group of schools", "gorilla brain", "academy of nreds", "sure foundation college", "century group of schools", "UNIBEN", "UNIPORT", "UNIUYO", "UNICAL"]
const jss2Names = ["unizik", "abia poly", "auchi poly", "ibadan poly", "enugu poly"]
const jss3Names = jss1Names.sort()
