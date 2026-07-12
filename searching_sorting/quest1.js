function partition(arr, low, high) {
    let pivot = arr[high];   // Last element as pivot
    let i = low;

    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            i++;
        }
    }

    [arr[i], arr[high]] = [arr[high], arr[i]];
    return i;   // Pivot's final index
}

function quickSelect(arr, low, high, k) {
    if (low <= high) {
        let pivotIndex = partition(arr, low, high);

        if (pivotIndex === k - 1) {
            return arr[pivotIndex];
        }

        if (pivotIndex > k - 1) {
            return quickSelect(arr, low, pivotIndex - 1, k);
        }

        return quickSelect(arr, pivotIndex + 1, high, k);
    }
}

let arr = [7, 10, 4, 3, 20, 15];
let k = 3;

console.log(quickSelect(arr, 0, arr.length - 1, k)); // 7