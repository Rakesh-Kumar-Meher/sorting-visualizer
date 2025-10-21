function bubbleSort(arr) {
  const steps = [arr.slice()];
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push(arr.slice());
      }
    }
  }
  return steps;
}

function selectionSort(arr) {
  const steps = [arr.slice()];
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push(arr.slice());
    }
  }
  return steps;
}

function insertionSort(arr) {
  const steps = [arr.slice()];
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
      steps.push(arr.slice());
    }
    arr[j + 1] = key;
    steps.push(arr.slice());
  }
  return steps;
}

function mergeSort(arr) {
  const steps = [arr.slice()];
  function mergeSortRecursive(start, end) {
    if (end - start <= 1) return;
    const mid = Math.floor((start + end) / 2);
    mergeSortRecursive(start, mid);
    mergeSortRecursive(mid, end);

    const merged = [];
    let i = start, j = mid;
    while (i < mid && j < end) {
      if (arr[i] < arr[j]) merged.push(arr[i++]);
      else merged.push(arr[j++]);
    }
    while (i < mid) merged.push(arr[i++]);
    while (j < end) merged.push(arr[j++]);

    for (let k = 0; k < merged.length; k++) {
      arr[start + k] = merged[k];
      steps.push(arr.slice());
    }
  }

  mergeSortRecursive(0, arr.length);
  return steps;
}

function quickSort(arr) {
  const steps = [arr.slice()];
  function quickSortRecursive(start, end) {
    if (start >= end) return;
    const pivot = arr[end];
    let i = start;
    for (let j = start; j < end; j++) {
      if (arr[j] < pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;
        steps.push(arr.slice());
      }
    }
    [arr[i], arr[end]] = [arr[end], arr[i]];
    steps.push(arr.slice());

    quickSortRecursive(start, i - 1);
    quickSortRecursive(i + 1, end);
  }

  quickSortRecursive(0, arr.length - 1);
  return steps;
}

// ✅ Export all functions properly
module.exports = {
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort
};
