const data = await Bun.file('./challenges/2026/2/data.txt').text();

const instructions = data.split('');

let currentPosition = 0;

const NUM_CHARS = 6;

const indexMapping: Record<number, string> = {
    0: 'r',
    1: 'o',
    2: 'y',
    3: 'g',
    4: 'b',
    5: 'v',
};

const characterMapping: Record<string, number> = Object.fromEntries(
    Object.entries(indexMapping).map(([index, character]) => [character, Number.parseInt(index)]),
);

/**
 * Moves to the next occurrence of the given character.
 * @param character The character to move to the next occurrence of.
 */
function moveToNextCharacter(character: string) {
    const currentMapPosition = currentPosition % NUM_CHARS;
    const desiredMapPosition = characterMapping[character];

    const offset =
        desiredMapPosition > currentMapPosition
            ? desiredMapPosition - currentMapPosition
            : NUM_CHARS - currentMapPosition + desiredMapPosition;

    currentPosition += offset;
}

for (const instruction of instructions) moveToNextCharacter(instruction);

// Part one
// export default currentPosition;

currentPosition = 0;

const instructionCounts = Object.fromEntries(Object.keys(characterMapping).map((character) => [character, 0]));

for (const instruction of instructions) instructionCounts[instruction]++;

const indexedInstructionCounts = Object.fromEntries(
    Object.entries(instructionCounts).map(([character, count]) => [characterMapping[character], count]),
);

/**
 * Moves to the farthest available character depending on which instructions remain.
 */
function moveToFarthestAvailableCharacter() {
    const currentIndex = currentPosition % NUM_CHARS;

    for (let offset = NUM_CHARS; offset > 0; offset--) {
        const nextCharacterIndex = ((currentIndex + offset) % NUM_CHARS).toString();

        if (indexedInstructionCounts[nextCharacterIndex] > 0) {
            indexedInstructionCounts[nextCharacterIndex]--;
            currentPosition += offset;

            return;
        }
    }

    throw new Error("No available characters to move to, this shouldn't be possible...");
}

for (let index = 0; index < instructions.length; index++) moveToFarthestAvailableCharacter(); // eslint-disable-line @typescript-eslint/prefer-for-of

// Part two
export default currentPosition;
