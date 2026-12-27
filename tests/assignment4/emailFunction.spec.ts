//Function written to find the Email id of the employee name, using name and column header as the parameters
async function getColumnIndex(table: Locator, headerName: string): Promise<number> {
  const headers = table.locator('thead th, tr:has(th) th');
  const texts = await headers.allTextContents();
  const normalized = texts.map((t) => t.trim().toLowerCase());
  const index = normalized.findIndex((t) => t === headerName.trim().toLowerCase());

  if (index === -1) {
    throw new Error(`Column header "${headerName}" not found in table.`);
  }

  return index;
}
async function getCellValueByHeaders(
  table: Locator,
  matchHeader: string,
  matchValue: string,
  targetHeader: string
): Promise<string> {
  const matchColIndex = await getColumnIndex(table, matchHeader);
  const targetColIndex = await getColumnIndex(table, targetHeader);

  const rows = table.locator('tbody tr');
  const matchingRow = rows.filter({
    has: table.page.locator('tr').locator('td').nth(matchColIndex).getByText(matchValue, { exact: true }),
  });

  const cellText = await matchingRow.first().locator('td').nth(targetColIndex).textContent();
  return cellText?.trim() ?? '';
}

// Example usage:
const email = await getCellValueByHeaders(table, 'First Name', 'Tim', 'Email');