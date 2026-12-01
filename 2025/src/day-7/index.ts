import { gridToString, inputToGrid } from '../utils/utils.js'
import type { options } from '../types/types.js'

import chalk from 'chalk'

export const part1 = async (input: string, options: options) => {
    const debug: boolean | undefined = options.debug
    const inputGrid = inputToGrid(input)
    const answer = countTachyonBeamSplits(inputGrid, debug)

    console.info(chalk.green(`The solution for part 1 is ${answer}`))
}

export const part2 = async (input: string, options: options) => {
    // TODO: Implement part 2 solution

    const answer = 0

    console.info(chalk.green(`The solution for part 2 is ${answer}`))
}

const getFreeSpaceChar = (): string => '.'

const isFreeSpace = (row: string[], position: number): boolean => {
    const freeSpace = getFreeSpaceChar()
    return row[position] === freeSpace
}

const isSplitter = (row: string[], position: number): boolean => {
    const splitter = '^'
    return row[position] === splitter
}

const isStartOrTachyonBeam = (row: string[], position: number): boolean => {
    const start = 'S'
    const tachyonBeam = '|'
    return row[position] === start || row[position] === tachyonBeam
}

const placeTachyomBeam = (grid: string[][], rowNumber: number, positionInRow: number): void => {
    const freeSpace = getFreeSpaceChar()
    const tachyonBeam = '|'
    const row = grid[rowNumber]

    if (isFreeSpace(row, positionInRow)) {
        row[positionInRow] = tachyonBeam
    }

    if (isSplitter(row, positionInRow)) {
        const leftNeighbour = row[positionInRow - 1]
        const rightNeighbour = row[positionInRow + 1]

        if (leftNeighbour !== undefined && leftNeighbour === freeSpace) row[positionInRow - 1] = tachyonBeam
        if (rightNeighbour !== undefined && rightNeighbour === freeSpace) row[positionInRow + 1] = tachyonBeam
    }
}

const countTachyonBeamSplits = (grid: string[][], debug?: boolean): number => {
    let count = 0

    const rows = grid.length
    const columns = grid[0].length

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            const currentRow = grid[i]

            if (isStartOrTachyonBeam(currentRow, j)) {
                const nextRow = grid[i + 1]

                if (!nextRow) continue

                if (isSplitter(nextRow, j)) {
                    count++
                }

                placeTachyomBeam(grid, i + 1, j)
            }
        }
    }

    if (debug) {
        console.log(gridToString(grid))
    }

    return count
}
