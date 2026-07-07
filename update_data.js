const fs = require('fs');
const parsedData = JSON.parse(fs.readFileSync('src/parsed_data.json', 'utf-8'));
let dataTs = fs.readFileSync('src/data.ts', 'utf-8');

const projectsString = JSON.stringify(parsedData.projects, null, 2);
const transactionsString = JSON.stringify(parsedData.transactions, null, 2);

dataTs = dataTs.replace(
  /export const initialProjects: Project\[\] = \[[\s\S]*?\];/,
  `export const initialProjects: Project[] = ${projectsString};`
);

dataTs = dataTs.replace(
  /export const initialTransactions: BudgetTransaction\[\] = \[[\s\S]*?\];/,
  `export const initialTransactions: BudgetTransaction[] = ${transactionsString};`
);

fs.writeFileSync('src/data.ts', dataTs);
console.log('Updated data.ts');
