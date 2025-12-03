// Part 1: Tonnage Validation
let tonnage = 1200; 
let meetsRequirement = tonnage >= 1000;
console.log("Part 1: Meets 1000kg requirement:", meetsRequirement);

// Part 1: Strictness Check
let costStr = '5000';
let costNum = 5000;

console.log("Part 1: Using == :", costStr == costNum);   // true
console.log("Part 1: Using === :", costStr === costNum); // false
console.log("=== is safer for KGL because it checks both value and type.");

// Export variables (optional if Part 2 needs them)
module.exports = { tonnage, meetsRequirement, costStr, costNum };

// Link Part 2: run it automatically after Part 1
require('./part_2.js');