import chalk from 'chalk'
import type { options } from '../types/types.js'

/*
 *
 * r = red (0)
 * o = orange (1)
 * y = yellow (2)
 * g = green (3)
 * b = blue (4)
 * v = violet (5)
 *
 * Max 6 steps distance with this repeatable pattern
 */
const repeatablePattern = ['r', 'o', 'y', 'g', 'b', 'v']

export const part1 = async (input: string, _options: options) => {
    const answer = calculateDistance(input)

    console.info(chalk.green(`The solution for part 1 is ${answer}`))
}

export const part2 = async (input: string, _options: options) => {
    const reorderedInput = reorderInput(input)
    const answer = calculateDistance(reorderedInput)

    console.info(chalk.green(`The solution for part 2 is ${answer}`))
}

const calculateDistance = (input: string): number => {
    const positions = { distance: 0, currentIndex: 0 }

    for (const char of input) {
        const target = repeatablePattern.indexOf(char)
        positions.distance += (target - positions.currentIndex + 6) % 6 || 6
        positions.currentIndex = target
    }

    return positions.distance
}

const reorderInput = (input: string): string => {
    const characterCount = []

    for (const char of repeatablePattern) {
        const numberOfCharacters = input.split(char).length - 1
        characterCount.push({ char, numberOfCharacters })
    }

    return (
        characterCount[0].char.repeat(characterCount[0].numberOfCharacters) +
        characterCount
            .slice(1)
            .reverse()
            .map(({ char, numberOfCharacters }) => char.repeat(numberOfCharacters))
            .join('')
    )
}

// This is the first version/implementation of the reorderInput function
const _reorderInputV1 = (input: string): string => {
    const characterCount = []

    for (const char of repeatablePattern) {
        const numberOfCharacters = input.split(char).length - 1
        characterCount.push({ char, numberOfCharacters })
    }

    let charactersReordered = characterCount[0].char.repeat(characterCount[0].numberOfCharacters)

    for (let index = characterCount.length - 1; index >= 1; index--) {
        charactersReordered += characterCount[index].char.repeat(characterCount[index].numberOfCharacters)
    }

    return charactersReordered
}
