import React from 'react';
import { Card, StatusIndicator } from './ui';
import { ChevronDownIcon, MoreIcon, EditIcon } from './Icons';

const InvoiceList = () => {
  const invoices = [
    {
      id: 1,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Fully Paid",
      statusType: "fully-paid"
    },
    {
      id: 2,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Unpaid",
      statusType: "unpaid"
    },
    {
      id: 3,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Disputed",
      statusType: "disputed"
    },
    {
      id: 4,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Paid",
      statusType: "paid"
    },
    {
      id: 5,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Paid",
      statusType: "paid"
    },
    {
      id: 6,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Partially Paid",
      statusType: "partially-paid"
    },
    {
      id: 7,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Paid",
      statusType: "paid"
    },
    {
      id: 8,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Overdue",
      statusType: "overdue"
    },
    {
      id: 9,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Awaited",
      statusType: "awaited"
    },
    {
      id: 10,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Draft",
      statusType: "draft"
    },
    {
      id: 11,
      clientName: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Paid",
      statusType: "paid"
    }
  ];

  return (
    <div className="space-y-3 p-2.5 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-roboto font-semibold text-sparko-dark-grey">Your Invoices</h2>
        <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
          <ChevronDownIcon className="w-2 h-1 text-black" />
        </div>
      </div>

      {/* Invoice List */}
      <div className="space-y-3">
        {invoices.map((invoice) => (
          <Card key={invoice.id} padding="medium">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-sm font-roboto font-medium text-grey-text">{invoice.clientName}</h3>
                <p className="text-xs font-roboto text-sparko-dark-grey">
                  {invoice.amount}, Due: {invoice.dueDate}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusIndicator status={invoice.statusType} showIcon={true} />
                {invoice.statusType === 'fully-paid' && (
                  <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                    <ChevronDownIcon className="w-2 h-1 text-black" />
                  </div>
                )}
                {(invoice.statusType === 'overdue' || invoice.statusType === 'awaited') && (
                  <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                    <MoreIcon className="w-[15px] h-[19.19px] text-sparko-dark-grey" />
                  </div>
                )}
                {invoice.statusType === 'draft' && (
                  <div className="w-5 h-5 bg-white rounded flex items-center justify-center">
                    <EditIcon className="w-3.5 h-3.5 text-sparko-dark-grey" />
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default InvoiceList;
