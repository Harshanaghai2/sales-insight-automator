const csv = require("csv-parser")
const fs = require("fs")
const XLSX = require("xlsx")

exports.parseFile = async (filePath) => {

  if(filePath.endsWith(".xlsx")){
    const workbook = XLSX.readFile(filePath)
    const sheet = workbook.Sheets[workbook.SheetNames[0]]
    return XLSX.utils.sheet_to_json(sheet)
  }

  return new Promise((resolve, reject) => {

    const results = []

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", data => results.push(data))
      .on("end", () => resolve(results))
      .on("error", reject)

  })
}