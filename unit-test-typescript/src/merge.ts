export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
  // Reverse collection_1 (max to min -> min to max)
  let arr1 = [];
  for (let i = collection_1.length - 1; i >= 0; i--) {
    arr1.push(collection_1[i]);
  }
  // Merge three sorted arrays (all min to max)
  let i = 0, j = 0, k = 0;
  const arr2 = collection_2;
  const arr3 = collection_3;
  const result: number[] = [];
  while (i < arr1.length || j < arr2.length || k < arr3.length) {
    let candidates: [number, string][] = [];
    if (i < arr1.length) candidates.push([arr1[i], 'i']);
    if (j < arr2.length) candidates.push([arr2[j], 'j']);
    if (k < arr3.length) candidates.push([arr3[k], 'k']);
    // Find min value
    let minIdx = 0;
    for (let idx = 1; idx < candidates.length; idx++) {
      if (candidates[idx][0] < candidates[minIdx][0]) minIdx = idx;
    }
    const [minVal, which] = candidates[minIdx];
    result.push(minVal);
    if (which === 'i') i++;
    else if (which === 'j') j++;
    else k++;
  }
  return result;
}
