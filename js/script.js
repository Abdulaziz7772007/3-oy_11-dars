// let evenArr = [2, 4, 6, 8, 10]
// let oddArr = [1, 3, 5, 7, 9]

// function getSum(evenArr) {
// 	let sum = 1
// 	evenArr.forEach((num) => {
// 		sum= sum *num
// 	})
// 	return sum
// }
// console.log(getSum(evenArr))

// function odd_arr(num) {
// 	return num ** 3
// }

// console.log(oddArr.map(odd_arr))

// 1. Har bir soâ€˜zni katta harf bilan yozish
// function capitalizeWords(str) {
// 	// 1. Boâ€˜sh joylardan boâ€˜lib soâ€˜zlarga ajratamiz
// 	// 2. Har bir soâ€˜zni birinchi harfini katta qilib, qolganini kichik yozamiz
// 	// 3. Soâ€˜zlarni yana boâ€˜sh joy bilan birlashtiramiz
// 	return str.split(' ').map(word =>
//       word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
//     ).join(" ")
// }
// console.log(capitalizeWords('salom dunyo')) // "Salom Dunyo"

// 2. Massivdagi har bir ismni katta harfga oâ€˜tkazing
// let names = ["ali", "vali", "hasan"]
// function toUpperNames(names) {
//   // 1. map() yordamida har bir ismdan yangi massiv yaratamiz
//   // 2. Har bir ismni toUpperCase() bilan yozamiz
// 	return names.map(names => names.toUpperCase())
// }
// console.log(toUpperNames(names)); // ["ALI", "VALI", "HASAN"]

// 3. Massivda nechta musbat son borligini toping

// let numbers = [1, -3, 4, 0, 6]
// let musbat = numbers.filter(countPositive)
// function countPositive(numbers) {
//   // 1. filter() yordamida musbat sonlargina ajratib oling
//   // 2. filter() natijasining uzunligini qaytaring
// 	return numbers > 0;
// }
// console.log(musbat.length); // 3

// 4. Stringdagi boâ€˜sh joylarni olib tashlang
// function removeSpaces(str) {
//   // 1. trim() yordamida bosh va oxiridagi boâ€˜sh joylarni oling
//   // 2. replaceAll() bilan oradagi boâ€˜sh joylarni ham olib tashlang
// 	return str.trim().replaceAll(" ", '')
// }
// console.log(removeSpaces("  salom   dunyo  ")); // "salomdunyo"

// 5. Berilgan sonlar orasidan biror juft son bor-yoâ€˜qligini tekshiring
// let numbers = [1, 3, 5, 8]
// let result = numbers.some(hasEvenNumber)
// function hasEvenNumber(arr) {
// 	// 1. some() yordamida bironta son juft ekanligini tekshiring
// 	return arr % 2 === 0;
// }
// console.log(result) // true

// 6. Massivdagi 0 qiymatli elementlarni olib tashlang
// let arr = [0, 1, 2, 0, 3]
// let zero = arr.filter(removeZeros)
// function removeZeros(arr) {
// 	// 1. filter() yordamida faqat 0 ga teng boâ€˜lmagan qiymatlarni oling
// 	return arr !== 0;
// }
// console.log(zero) // [1, 2, 3]

// 7. Har bir soâ€˜zni teskari qilib qaytaring

// let text = 'salom dunyo'

// function reverseWords(str) {
// 	// 1. split() bilan soâ€˜zlarga ajrating
// 	// 2. map() orqali har bir soâ€˜zni teskari qilib chiqing
// 	// 3. Soâ€˜zlarni yana birlashtiring
// 	let arr = str.split(' ')
// 	let reverse = arr.reverse().map(str => str.split("").reverse().join(''))
// 	let result = reverse.join(' ')
// 	return result
// }
// console.log(reverseWords(text)) // "molas oynud"

// 8. Faqat 3 harfli soâ€˜zlarni qoldiring
// let arr = ['sal', 'olma', 'kor', 'bor']
// let length3 = arr.filter(threeLetterWords)
// function threeLetterWords(arr) {
// 	// 1. filter() yordamida uzunligi 3 ga teng soâ€˜zlarni ajrating
// 	return arr.length === 3;
// }
// console.log(length3) // ["sal", "koâ€˜r", "bor"]

// 9. Massivdagi sonlarni 2 ga koâ€˜paytiring

// function doubleNumbers(numbers) {
// 	// 1. map() yordamida har bir elementni 2 ga koâ€˜paytiring
// 	return numbers.map(num => num *2)
// }
// console.log(doubleNumbers([1, 2, 3])) // [2, 4, 6]

// 10. Matndagi har bir harfni alohida massivga oling
// function splitChars(str) {
// 	// 1. split('') orqali harflarga boâ€˜ling
// 	return str.split('')
// }
// console.log(splitChars('hello')) // ['h','e','l','l','o']

// 11. Massivdagi butun sonlarni saqlang
// let arr = [1.5, 2, 3.1, 4];

// let only = arr.filter(onlyIntegers);

// function onlyIntegers(value) {
//   // 1. filter() yordamida Number.isInteger bilan tekshirish
//   return Number.isInteger(value);
// }

// console.log(only); // [2, 4]

// 12. Massivdagi har bir elementga uning indexini qoâ€˜shing
// function addIndex(arr) {
// 	// 1. map() yordamida qiymatga uning indeksini qoâ€˜shing
// 	return arr.map((arr, index) => arr + index)
// }
// console.log(addIndex([10, 20, 30])) // [10, 21, 32]

// 13. Stringda nechta 'a' harfi borligini sanang
// let world = 'Ananas'
// function countA(str) {
// 	// 1. toLowerCase() qiling
// 	// 2. split() bilan harflarga boâ€˜ling
// 	// 3. filter() orqali faqat 'a' harflarini oling va uzunligini toping
// 	let text = str.toLowerCase()
// 	let letters = text.split('');
// 	let numA = letters.filter(harf => harf === 'a');
// 	return numA.length
// }
// console.log(countA(world)) // 3

// 14. Har bir soâ€˜zdan faqat birinchi harfni oling
// function getInitials(str) {
// 	// 1. split() orqali soâ€˜zlarga boâ€˜ling
// 	// 2. map() orqali har bir soâ€˜zdan faqat birinchi harfni oling
// 	// 3. join('') bilan birlashtiring
// 	return str
// 		.split(' ')
// 		.map(soz => soz[0].toUpperCase())
// 		.join('')
// }
// console.log(getInitials('Hello World From JS')) // "HWFJ"

// 15. Ichma-ich massivlarni tekislashtiring
// function flattenArray(arr) {
// 	// 1. flat() metodidan foydalaning
// 	return arr.flat(Infinity)
// }
// console.log(flattenArray([1, [2, 3], [4, 5]])) // [1,2,3,4,5]

// 16. Faqat harflardan iborat stringlarni ajrating
// function onlyWords(arr) {
// 	// 1. filter() bilan faqat /^[a-zA-Z]+$/ ga mos stringlarni ajrating
// 	return arr.filter(word => /^[a-zA-Z]+$/.test(word))
// }
// console.log(onlyWords(['hello', '123', 'world!', 'JS'])) // ["hello", "JS"]

// 17. Stringdagi raqamlarni sonlarga aylantiring
// function extractNumbers(str) {
// 	// 1. split('') bilan harflarga boâ€˜ling
// 	// 2. filter() bilan faqat raqamlar ajrating
// 	// 3. map() bilan ularni Number ga aylantiring
// 	return str.split('').filter(son => /^[0-9]$/.test(son)).map(Number)
// }
// console.log(extractNumbers('ab1c3d2')) // [1,3,2]

// 18. Har bir soâ€˜zni teskari qilib, oxirgi soâ€˜zni katta harf bilan qaytaring
// function specialReverse(str) {
// 	// 1. split() orqali soâ€˜zlarga boâ€˜ling
// 	// 2. map() orqali har birini teskari qiling
// 	// 3. oxirgi soâ€˜zni toUpperCase() qiling
//   let words = str.split(' ');
//   let reversed = words.map(word => word.split('').reverse().join(''));
//   let lastIndex = reversed.length - 1;
//   reversed[lastIndex] = reversed[lastIndex].toUpperCase();
//   return reversed;
// }
// console.log(specialReverse('salom dunyo js')) // ['molas', 'oynud', 'SJ']

// 19. 2-qavatgacha boâ€˜lgan ichki massivlarni flatten qiling (flatMap bilan)
// function flatMapExample(arr) {
// 	// 1. flatMap() yordamida birinchi qatlamni yoying
// 	// 2. Ichidagi yana bitta massiv boâ€˜lsa, uni ham yoying
// 	  return arr.flatMap(item => Array.isArray(item) ? item : [item]);

// }
// console.log(flatMapExample([1, [2, [3, 4]], 5])) // [1,2,[3,4],5]

// 20. Massivda barcha qiymatlar son ekanligini tekshiring

// function allNumbers(arr) {
// 	// 1. every() yordamida typeof qiymat 'number' ekanligini tekshiring
// 	return arr.every(item => typeof item === 'number')
// }
// console.log(allNumbers([1, 2, 3])) // true
