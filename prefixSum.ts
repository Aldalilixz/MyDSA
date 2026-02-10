/**
 * PROBLEM 1: PREFIX SUM ARRAY & RANGE SUM QUERY
 * * Description:
 * 1. buildPrefixSum: Pre-calculates the cumulative sum of an array.
 * - Time Complexity: O(n) to build.
 * - Space Complexity: O(n) to store the prefix array.
 * * 2. sumRange2: Calculates the sum of elements between indices [L, R] in O(1) time.
 * pattern used should avoid expensive O(n) loops when performing 
 * multiple range sum queries on the same data set.
 */
function buildPrefixSum(nums: number[]): number[] {
    let result = 0;
    let prefixArr: number[] = [];
    for (let i: number = 0; i < nums.length; i++) {
        result = result + nums[i]
        prefixArr[i] = result
    }

    return prefixArr;
}

function sumRange(nums: number[], start: number, end: number): number {
    let sum = 0;
    for (let j: number = start; j < end + 1; j++) {
        sum = sum + nums[j]
    }
    return sum
}

function sumRange2(prefixArr: number[], start: number, end: number): number {
    if (start == 0 && end == prefixArr.length-1) {
        return prefixArr[end]
    }
    return prefixArr[end] - prefixArr[start - 1]
}

// --- TEST CASE ---
// Case 0:
const input = [3, 1, 4, 1, 5, 9];
const expected = [3, 4, 8, 9, 14, 23];

const result = buildPrefixSum(input);

const isCorrect = JSON.stringify(result) === JSON.stringify(expected);
console.log(isCorrect ? "✅ Prefix sum Success" : "❌ Prefix sum Failed");
console.log("Range Sum [1, 4] test:", sumRange(input, 1, 4) === 11 ? "✅ Range Sum Passed" : "❌ Range Sum Failed");
console.log("Range Sum2 [1, 4] test:", sumRange2(result, 1, 4) === 11 ? "✅ Range Sum Passed" : "❌ Range Sum Failed");


// Case 1: The "Start of Array" Case (L = 0)
// This often causes an "index -1" error if not handled!
const input0 = [3, 1, 4];
const result0 = buildPrefixSum(input0);
console.log("Range Sum [0, 2] test:", sumRange2(result0, 0, 2) === 8 ? "✅ Range Sum (Start) Passed" : "❌ Range Sum (Start) Failed");

// Case 2: Single Element Array
// The prefix sum of [5] should just be [5]
const input1 = [5];
const result1 = buildPrefixSum(input1);
console.log("Single Element test:", sumRange2(result1, 0, 0) === 5 ? "✅ Single Element Passed" : "❌ Single Element Failed");

// Case 3: Negative Numbers
// Prefix sums work for negatives too! [10, -2, 5] -> [10, 8, 13]
const inputNeg = [10, -2, 5];
const resultNeg = buildPrefixSum(inputNeg);
const expectedNeg = [10, 8, 13];
console.log("Negative Numbers Prefix test:", JSON.stringify(resultNeg) === JSON.stringify(expectedNeg) ? "✅ Negatives Passed" : "❌ Negatives Failed");
console.log("Negative Range [1, 2] test:", sumRange2(resultNeg, 1, 2) === 3 ? "✅ Neg Range Passed" : "❌ Neg Range Failed");

// Case 4: Large Range (Full Array)
const inputLarge = [1, 1, 1, 1, 1];
const resultLarge = buildPrefixSum(inputLarge);
console.log("Full Array Range test:", sumRange2(resultLarge, 0, 4) === 5 ? "✅ Full Range Passed" : "❌ Full Range Failed");
