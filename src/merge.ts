export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const result: number[] = [];
  let i = collection_1.length - 1;
  let j = 0;
  let k = 0;

  while (i >= 0 || j < collection_2.length || k < collection_3.length) {
    const first = i >= 0 ? collection_1[i] : Infinity;
    const second = j < collection_2.length ? collection_2[j] : Infinity;
    const third = k < collection_3.length ? collection_3[k] : Infinity;

    if (first <= second && first <= third) {
      result.push(first);
      i--;
    } else if (second <= third) {
      result.push(second);
      j++;
    } else {
      result.push(third);
      k++;
    }
  }

  return result;
}
