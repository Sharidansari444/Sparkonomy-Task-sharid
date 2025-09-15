import React from 'react';
import { InvoiceIcon } from './Icons';
import { Card, TimePeriodSelector } from './ui';
import IncomeTrendChart from './IncomeTrendChart';
import graph from "../assets/graph.png"

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Main Dashboard Card */}
      <Card className="relative rounded-t-46 p-4 space-y-3.5">
        {/* Header Section */}
        <div className="flex flex-col justify-center items-center space-y-2  " style={{background:"#F2F2F2", borderRadius:"30px"}}>
          <div className=' w-[358px] h-[180px] flex flex-col justify-center items-center space-y-2 pt-6 '>

          {/* Icon */}
          <div className="w-[64px] h-[64px]  rounded-full flex items-center justify-center">
            <InvoiceIcon className="w-[50.67px] h-[50.67px" />
          </div>

          {/* Title and Description */}
          <div className="text-center w-[358px] h-[160px] space-y-2">
            <h1 className="text-2xl font-roboto font-semibold text-center bg-gradient-primary bg-clip-text text-transparent">
              Create New Invoice
            </h1>
            <p className="text-xs font-roboto text-sparko-dark-grey text-center max-w-75">
              Start by creating and sending new invoice
            </p>
          </div>

          {/* Upload Text */}
          </div>
        </div>
          <div className="text-center w-[358px] h-[44px] py-3">
            <p className="text-xs font-roboto text-primary-purple ml-8">
              Or Upload an existing invoice and set payment reminder
            </p>
          </div>

        {/* Time Period Section */}
        <div className="space-y-3">
          <Card padding="medium">
            <TimePeriodSelector />
          </Card>

          {/* Total Earnings */}
          <Card padding="medium">
            <div className="space-y-1">
              <h3 className="text-sm font-roboto font-medium text-sparko-dark-grey">Total Earnings</h3>
              <p className="text-xl font-roboto font-semibold text-primary-purple">$1,25,000</p>
            </div>
          </Card>

          {/* Payment Status Cards */}
          <div className="flex gap-3">
            <Card padding="medium" className="flex-1">
              <div className="space-y-3">
                <h3 className="text-sm font-roboto font-medium text-sparko-dark-grey">Payment Awaited</h3>
                <p className="text-base font-roboto font-semibold text-primary-purple">$25,000</p>
              </div>
            </Card>
            <Card padding="medium" className="flex-1">
              <div className="space-y-3">
                <h3 className="text-sm font-roboto font-medium text-sparko-dark-grey">Payment Overdue</h3>
                <p className="text-base font-roboto font-semibold text-primary-purple">$25,000</p>
              </div>
            </Card>
          </div>

          {/* Income Trend */}
          <Card padding="medium">
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-roboto font-medium text-grey-text">Income Trend</h3>
                <p className="text-sm font-roboto text-grey-text max-w-75">
                  Your monthly income and growth for the last 6 months.
                </p>
              </div>
              <div className="bg-white rounded-12 p-3">
                <img src={graph} alt="" />
                {/* <IncomeTrendChart /> */}
              </div>
            </div>
          </Card>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
