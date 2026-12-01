import { splitBy } from '../utils/utils.js'
import chalk from 'chalk'
import type { options } from '../types/types.js'

export const part1 = async (input: string, options: options) => {
    const lines = splitBy(input)
    const unique = lines.filter(onlyUnique)
    const numbersAndCounts = countNumbers(lines, unique)

    const answer = calculateThreeMostCommon(numbersAndCounts)

    console.info(chalk.green(`The solution for part 1 is ${answer}`))
}

export const part2 = async (input: string, options: options) => {
    const lines = splitBy(input)
    const unique = lines.filter(onlyUnique)
    const numbersAndCounts = countNumbers(lines, unique)

    const answer = calculateThreeLeastOften(numbersAndCounts)

    console.info(chalk.green(`The solution for part 2 is ${answer}`))
}

const onlyUnique = (value: string, index: number, array: string[]) => {
    return array.indexOf(value) === index
}

const countNumbers = (lines: string[], uniqueNumbers: string[]): { number: number; count: number }[] => {
    const numbersAndCounts = []

    for (const uniqueNumber of uniqueNumbers) {
        const number = parseInt(uniqueNumber)
        const count = lines.filter((line) => line.includes(uniqueNumber)).length

        numbersAndCounts.push({ number, count })
    }

    const sortedNumbersAndCounts = numbersAndCounts.sort((a, b) => a.count - b.count)

    return sortedNumbersAndCounts
}

const calculateThreeMostCommon = (numbersAndCounts: { number: number; count: number }[]): number =>
    (numbersAndCounts.at(-1)?.number ?? 0) *
    (numbersAndCounts.at(-2)?.number ?? 0) *
    (numbersAndCounts.at(-3)?.number ?? 0)

const calculateThreeLeastOften = (numbersAndCounts: { number: number; count: number }[]): number =>
    (numbersAndCounts.at(0)?.number ?? 0) *
    (numbersAndCounts.at(1)?.number ?? 0) *
    (numbersAndCounts.at(2)?.number ?? 0)
