const MIN_NUMBERS_COUNT = 2;
const MAX_NUMBERS_COUNT = Math.pow(10, 4);
const MIN_NUMBER_VALUE = Math.pow(-10, 9);
const MAX_NUMBER_VALUE = Math.pow(10, 9);

function isNumberValid(num: number): boolean {
    return num >= MIN_NUMBER_VALUE && num <= MAX_NUMBER_VALUE;
}

function isTargetValid(num: number): boolean {
    return isNumberValid(num);
}

function twoSum(nums: number[], target: number): number[] {
    const totalNumbersToProcess = nums.length

    if (!(totalNumbersToProcess >= MIN_NUMBERS_COUNT && totalNumbersToProcess <= MAX_NUMBERS_COUNT) || !isTargetValid(target)) {
        return [];
    }

    const map = new Map<number, number>();

    for (let index = 0; index < totalNumbersToProcess; index++) {
        const num = nums[index];
        if (!isNumberValid(num)) {
            continue;
        }

        const restOfTarget = target - num;
        if (map.has(restOfTarget)) {
            return [map.get(restOfTarget)!, index];
        }

        map.set(num, index);
    }

    return [];
}
