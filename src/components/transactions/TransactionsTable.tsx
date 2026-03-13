import React, { useMemo } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
} from '@tanstack/react-table';
import { ArrowUpDown, Search, Filter, Download } from 'lucide-react';
import { Transaction } from '../../types/finance';
import { useFinanceStore } from '../../store';
import { formatCurrency } from '../../utils';
import { Badge, Card, CardHeader, CardTitle, CardContent, Button } from '../ui';

const columnHelper = createColumnHelper<Transaction>();

export const TransactionsTable = () => {
  const { transactions, searchQuery } = useFinanceStore();

  const columns = useMemo(() => [
    columnHelper.accessor('date', {
      header: 'Date',
      cell: (info) => <span className="text-zinc-500">{info.getValue()}</span>,
    }),
    columnHelper.accessor('description', {
      header: 'Description',
      cell: (info) => <span className="font-medium text-zinc-900 dark:text-zinc-100">{info.getValue()}</span>,
    }),
    columnHelper.accessor('category', {
      header: 'Category',
      cell: (info) => <Badge variant="neutral">{info.getValue()}</Badge>,
    }),
    columnHelper.accessor('type', {
      header: 'Type',
      cell: (info) => (
        <span className={info.getValue() === 'income' ? 'text-emerald-600' : 'text-rose-600'}>
          {info.getValue().charAt(0).toUpperCase() + info.getValue().slice(1)}
        </span>
      ),
    }),
    columnHelper.accessor('amount', {
      header: ({ column }) => (
        <button
          className="flex items-center gap-1 hover:text-zinc-900 transition-colors"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Amount
          <ArrowUpDown className="w-3 h-3" />
        </button>
      ),
      cell: (info) => (
        <span className={info.row.original.type === 'income' ? 'font-bold text-emerald-600' : 'font-bold text-zinc-900 dark:text-zinc-100'}>
          {info.row.original.type === 'expense' ? '-' : '+'}{formatCurrency(info.getValue())}
        </span>
      ),
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => {
        const status = info.getValue();
        return (
          <Badge variant={status === 'completed' ? 'success' : status === 'pending' ? 'warning' : 'danger'}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        );
      },
    }),
  ], []);

  const table = useReactTable({
    data: transactions,
    columns,
    state: {
      globalFilter: searchQuery,
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: {
      pagination: {
        pageSize: 5,
      },
    },
  });

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <CardTitle>Recent Transactions</CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => alert('Filter options coming soon!')}>
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm" onClick={() => alert('Exporting transactions...')}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="border-b border-zinc-100 dark:border-zinc-800">
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-6 py-4 text-sm">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800">
          <div className="text-sm text-zinc-500">
            Showing {table.getRowModel().rows.length} of {transactions.length} transactions
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
