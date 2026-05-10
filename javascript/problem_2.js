// Problem 2: Two Sum
function findTwoSum(nums, target) {
    // Nested loops approach (allowed requirement)
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    // Problem states there is exactly one solution, so this is fallback
    return [];
}

// Test Cases (2+ required)
console.log('Test 1: nums = [2,7,11,15], target = 9 →', findTwoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log('Test 2: nums = [3,2,4], target = 6 →', findTwoSum([3, 2, 4], 6));         // [1, 2]
console.log('Test 3: nums = [3,3], target = 6 →', findTwoSum([3, 3], 6));               // [0, 1]