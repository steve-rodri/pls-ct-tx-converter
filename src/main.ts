import { processCSV } from "./processCSV"

function main() {
  // Retrieve input and output file paths from command-line arguments.
  const inputFile = process.argv[2]
  const outputFile = process.argv[3]
  const address = process.argv[4]

  if (!inputFile || !outputFile || !address) {
    console.error("Usage: bun run convert <input.csv> <output.csv> <address>")
    process.exit(1)
  }

  processCSV(inputFile, outputFile, address)
}

main()
