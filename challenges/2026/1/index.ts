const data = await Bun.file('./challenges/2026/1/data.txt').text();

const IS_PART_TWO = true;

const totals: Record<string, number> = {};

for (const number of data.split('\n')) {
    if (!(number in totals)) totals[number] = 0;

    totals[number]++;
}

const sortedResults = Object.entries(totals).sort((a, b) => (IS_PART_TWO ? a[1] - b[1] : b[1] - a[1])); // eslint-disable-line @typescript-eslint/no-unnecessary-condition

const productOfDesiredThree = sortedResults
    .slice(0, 3)
    .map((result) => Number.parseInt(result[0]))
    .reduce((previous, current) => previous * current, 1);

export default productOfDesiredThree;
