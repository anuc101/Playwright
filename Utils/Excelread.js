const XLSX = require('xlsx') // To import the libraries of 'xlsx'
function getData(){
    const workbook = XLSX.readFile('Testdata/testcredentials.xlsx') //readfile is funcion inside xlsx library
    const worksheet = workbook.Sheets['loginsheet']
    const data = XLSX.utils.sheet_to_json(worksheet) //converts the worksheet data into json format
    return data
}

module.exports = {getData} //exports getData function to import in all classes


//function getData(sheetname)