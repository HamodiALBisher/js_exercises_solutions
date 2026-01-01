
// Question 1
function boolToWord(bool) {
  if (bool) {
    return "Yes";
  } else {
    return "No";
  }
}

// Question 2
function sumTwoLowestNumbers(numbers) {
  var sorted = numbers.slice().sort(function (a, b) {
    return a - b;
  });
  return sorted[0] + sorted[1];
}

// Question 3
function binaryArrayToNumber(arr) {
  var result = 0;
  var i;
  for (i = 0; i < arr.length; i++) {
    result = result * 2 + arr[i];
  }
  return result;
}

// Question 4
function findNextSquare(sq) {
  var root = Math.sqrt(sq);
  if (root % 1 !== 0) {
    return -1;
  }
  var nextRoot = root + 1;
  return nextRoot * nextRoot;
}

// Question 5
function findUniq(arr) {
  var sorted = arr.slice().sort(function (a, b) {
    return a - b;
  });
  if (sorted[0] !== sorted[1]) {
    return sorted[0];
  } else {
    return sorted[sorted.length - 1];
  }
}

// Question 6
function summation(num) {
  var sum = 0;
  var i;
  for (i = 1; i <= num; i++) {
    sum = sum + i;
  }
  return sum;
}

// Question 7
function centuryFromYear(year) {
  return Math.floor((year - 1) / 100) + 1;
}

// Question 8
function basicOp(operation, value1, value2) {
  if (operation === "+") {
    return value1 + value2;
  }
  if (operation === "-") {
    return value1 - value2;
  }
  if (operation === "*") {
    return value1 * value2;
  }
  if (operation === "/") {
    return value1 / value2;
  }
  return NaN;
}

// Question 9
function nb_year(p0, percent, aug, p) {
  var years = 0;
  var population = p0;
  while (population < p) {
    population = population + population * (percent / 100) + aug;
    population = Math.floor(population);
    years = years + 1;
  }
  return years;
}

// Question 10
function number(busStops) {
  var people = 0;
  var i;
  for (i = 0; i < busStops.length; i++) {
    people = people + busStops[i][0];
    people = people - busStops[i][1];
  }
  return people;
}

// Question 11
function fibonacci(n) {
  if (n === 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  var prev = 0;
  var curr = 1;
  var i;
  for (i = 2; i <= n; i++) {
    var next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}

// Question 12
function tribonacci(signature, n) {
  var result = [];
  var i;
  if (n === 0) {
    return result;
  }
  for (i = 0; i < signature.length && i < n; i++) {
    result.push(signature[i]);
  }
  i = signature.length;
  while (result.length < n) {
    var sum = result[i - 1] + result[i - 2] + result[i - 3];
    result.push(sum);
    i = i + 1;
  }
  return result;
}

// Question 13
function removeChar(str) {
  return str.slice(1, str.length - 1);
}

// Question 14
function repeatStr(count, str) {
  var result = "";
  var i;
  for (i = 0; i < count; i++) {
    result = result + str;
  }
  return result;
}

// Question 15
function toCamelCase(str) {
  var result = "";
  var i;
  var makeUpper = false;
  for (i = 0; i < str.length; i++) {
    var ch = str[i];
    if (ch === "-" || ch === "_") {
      makeUpper = true;
    } else {
      if (makeUpper) {
        result = result + ch.toUpperCase();
        makeUpper = false;
      } else {
        result = result + ch;
      }
    }
  }
  return result;
}

// Question 16
function toWeirdCase(string) {
  var words = string.split(" ");
  var i;
  var j;
  for (i = 0; i < words.length; i++) {
    var word = words[i];
    var newWord = "";
    for (j = 0; j < word.length; j++) {
      var char = word[j];
      if (j % 2 === 0) {
        newWord = newWord + char.toUpperCase();
      } else {
        newWord = newWord + char.toLowerCase();
      }
    }
    words[i] = newWord;
  }
  return words.join(" ");
}

// Question 17
function abbrevName(name) {
  var parts = name.split(" ");
  var first = parts[0][0].toUpperCase();
  var second = parts[1][0].toUpperCase();
  return first + "." + second;
}

// Question 18
function maskify(cc) {
  var length = cc.length;
  if (length <= 4) {
    return cc;
  }
  var masked = "";
  var i;
  for (i = 0; i < length - 4; i++) {
    masked = masked + "#";
  }
  return masked + cc.slice(length - 4);
}

// Question 19
function findShort(s) {
  var words = s.split(" ");
  var i;
  var min = words[0].length;
  for (i = 1; i < words.length; i++) {
    if (words[i].length < min) {
      min = words[i].length;
    }
  }
  return min;
}

// Question 20
function findLongWords(s) {
  var words = s.split(" ");
  var longest = [];
  var maxLen = 0;
  var i;
  for (i = 0; i < words.length; i++) {
    var len = words[i].length;
    if (len > maxLen) {
      maxLen = len;
      longest = [words[i]];
    } else if (len === maxLen) {
      longest.push(words[i]);
    }
  }
  return longest;
}
