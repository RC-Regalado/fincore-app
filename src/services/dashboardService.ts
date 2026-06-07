import { AccountStatus, TransactionStatus } from '../api/generated';
import { listAccounts } from './accountsService';
import { listTransactions } from './transactionsService';

export async function getDashboardSummary() {
  const [accountsPage, pendingTransactions, completedTransactions] = await Promise.all([
    listAccounts({ page: 1, pageSize: 1000 }),
    listTransactions({ page: 1, pageSize: 1, status: TransactionStatus.Pending }),
    listTransactions({ page: 1, pageSize: 1, status: TransactionStatus.Completed }),
  ]);

  let accounts = accountsPage.items ?? [];
  if ((accountsPage.totalPages ?? 1) > 1) {
    const remaining = await Promise.all(
      Array.from({ length: (accountsPage.totalPages ?? 1) - 1 }, (_, index) =>
        listAccounts({ page: index + 2, pageSize: accountsPage.pageSize ?? 1000 }),
      ),
    );
    accounts = accounts.concat(remaining.flatMap((page) => page.items ?? []));
  }

  return {
    activeAccounts: accounts.filter((account) => account.status === AccountStatus.Active).length,
    inactiveAccounts: accounts.filter((account) => account.status === AccountStatus.Inactive).length,
    pendingTransactions: pendingTransactions.totalItems ?? 0,
    completedTransactions: completedTransactions.totalItems ?? 0,
  };
}
