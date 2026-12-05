export function formatDate(date: Date): string {
  const joiningDate = new Date(date);
  return `${joiningDate.toLocaleDateString('en-US', { month: 'short'})} ${joiningDate.getDate()}, ${joiningDate.getFullYear()}`;
}