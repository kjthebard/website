"use client";

import { useState } from "react";

interface Claim {
  claimId: string;
  date: string;
  type: string;
  status: string;
  amount: {
    claimed: number;
    approved: number;
    paid: number;
  };
  description: string;
}

interface Payment {
  paymentId: string;
  date: string;
  amount: number;
  status: string;
  method: string;
  reference: string;
  description?: string;
}

interface ContractData {
  contract: {
    id: string;
    type: string;
    effectiveDate: string;
    expirationDate: string;
    policyNumber: string;
    contractor: {
      name: string;
      licenseNumber: string;
      address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
      };
    };
    client: {
      id: string;
      name: string;
      contactPerson: string;
      email: string;
      address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
      };
    };
    saleDetails: {
      itemDescription: string;
      coverageType: string;
      premium: {
        amount: number;
        currency: string;
        paymentFrequency: string;
      };
      deductible: number;
      coverageLimit: number;
    };
    claims: Claim[];
    payments: Payment[];
    netPosition: {
      totalPremium: number;
      totalClaimsPaid: number;
      netBalance: number;
      asOf: string;
    };
  };
}

export default function InsuranceContractViz() {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  const contractData: ContractData = {
    contract: {
      id: "INS-BS-2020-78432",
      type: "Bill of Sale",
      effectiveDate: "2020-03-15",
      expirationDate: "2021-03-15",
      policyNumber: "POL-2020-78234",
      contractor: {
        name: "Prime Insurance Corp",
        licenseNumber: "LIC-2019-45678",
        address: {
          street: "1200 Financial District",
          city: "Chicago",
          state: "IL",
          zipCode: "60601",
        },
      },
      client: {
        id: "CLI-2020-88234",
        name: "Acme Manufacturing Inc",
        contactPerson: "John Smith",
        email: "john.smith@acme.com",
        address: {
          street: "4500 Industrial Blvd",
          city: "Detroit",
          state: "MI",
          zipCode: "48201",
        },
      },
      saleDetails: {
        itemDescription: "Commercial Property Insurance Policy",
        coverageType: "Full Coverage",
        premium: {
          amount: 45000,
          currency: "USD",
          paymentFrequency: "Annual",
        },
        deductible: 5000,
        coverageLimit: 2500000,
      },
      claims: [
        {
          claimId: "CLM-2020-001",
          date: "2020-06-12",
          type: "Property Damage",
          status: "Settled",
          amount: { claimed: 25000, approved: 22000, paid: 22000 },
          description: "Storm damage to warehouse roof",
        },
        {
          claimId: "CLM-2020-002",
          date: "2020-09-28",
          type: "Liability",
          status: "Settled",
          amount: { claimed: 15000, approved: 12500, paid: 12500 },
          description: "Third party injury on premises",
        },
        {
          claimId: "CLM-2020-003",
          date: "2020-11-05",
          type: "Fire Damage",
          status: "Closed",
          amount: { claimed: 8500, approved: 8500, paid: 8500 },
          description: "Equipment fire in storage unit",
        },
      ],
      payments: [
        {
          paymentId: "PAY-2020-001",
          date: "2020-03-15",
          amount: 45000,
          status: "Completed",
          method: "Bank Transfer",
          reference: "REF-BT-20200315-001",
        },
        {
          paymentId: "PAY-2020-002",
          date: "2020-04-15",
          amount: -22000,
          status: "Completed",
          method: "Check",
          reference: "REF-CHK-20200415-001",
          description: "Claim settlement - CLM-2020-001",
        },
        {
          paymentId: "PAY-2020-003",
          date: "2020-10-15",
          amount: -12500,
          status: "Completed",
          method: "Bank Transfer",
          reference: "REF-BT-20201015-001",
          description: "Claim settlement - CLM-2020-002",
        },
        {
          paymentId: "PAY-2020-004",
          date: "2020-11-20",
          amount: -8500,
          status: "Completed",
          method: "Check",
          reference: "REF-CHK-20201120-001",
          description: "Claim settlement - CLM-2020-003",
        },
      ],
      netPosition: {
        totalPremium: 45000,
        totalClaimsPaid: 43000,
        netBalance: 2000,
        asOf: "2020-12-31",
      },
    },
  };

  const { contract } = contractData;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Insurance Bill of Sale Contract
        </h2>
        <p className="text-slate-600">
          Policy: {contract.policyNumber} | {contract.effectiveDate} -{" "}
          {contract.expirationDate}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* JSON Preview Section */}
        <div className="bg-slate-900 rounded-lg p-4 overflow-auto max-h-[600px]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-emerald-400 font-mono text-sm">
              contract.json
            </h3>
            <span className="text-slate-500 text-xs">example data</span>
          </div>
          <pre className="text-xs font-mono text-slate-300 overflow-x-auto">
            {JSON.stringify(contractData, null, 2)}
          </pre>
        </div>

        {/* Visual Representation Section */}
        <div className="space-y-6">
          {/* Contract Info Card */}
          <div className="bg-white border-2 border-slate-200 rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <h3 className="font-semibold text-slate-800">Contract Details</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Type:</span>
                <span className="font-medium">{contract.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Client:</span>
                <span className="font-medium">{contract.client.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Premium:</span>
                <span className="font-medium text-emerald-600">
                  {formatCurrency(contract.saleDetails.premium.amount)}
                </span>
              </div>
            </div>
          </div>

          {/* Arrow pointing to Claims & Payments */}
          <div className="relative">
            <div className="absolute -left-8 top-1/2 -translate-y-1/2">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                className="animate-pulse"
              >
                <path
                  d="M5 20 L30 20 M20 10 L30 20 L20 30"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Claims Section */}
            <div
              className={`bg-amber-50 border-2 border-amber-200 rounded-lg p-4 cursor-pointer transition-all duration-300 ${
                hoveredSection === "claims" ? "ring-2 ring-amber-400" : ""
              }`}
              onMouseEnter={() => setHoveredSection("claims")}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                <h3 className="font-semibold text-amber-800">
                  Claims Data (2020)
                </h3>
              </div>
              <div className="space-y-2">
                {contract.claims.map((claim) => (
                  <div
                    key={claim.claimId}
                    className="bg-white rounded p-2 text-sm border border-amber-100"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-medium text-slate-700">
                          {claim.type}
                        </span>
                        <span className="text-slate-400 text-xs ml-2">
                          {claim.date}
                        </span>
                      </div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          claim.status === "Settled"
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {claim.status}
                      </span>
                    </div>
                    <div className="mt-1 flex gap-4 text-xs text-slate-500">
                      <span>Claimed: {formatCurrency(claim.amount.claimed)}</span>
                      <span>Paid: {formatCurrency(claim.amount.paid)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2 border-t border-amber-200 text-sm font-medium text-amber-800">
                Total Claims Paid:{" "}
                {formatCurrency(contract.netPosition.totalClaimsPaid)}
              </div>
            </div>

            {/* Payments Section */}
            <div
              className={`mt-4 bg-blue-50 border-2 border-blue-200 rounded-lg p-4 cursor-pointer transition-all duration-300 ${
                hoveredSection === "payments" ? "ring-2 ring-blue-400" : ""
              }`}
              onMouseEnter={() => setHoveredSection("payments")}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <h3 className="font-semibold text-blue-800">
                  Payments Data (2020)
                </h3>
              </div>
              <div className="space-y-2">
                {contract.payments.map((payment) => (
                  <div
                    key={payment.paymentId}
                    className="bg-white rounded p-2 text-sm border border-blue-100"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-medium text-slate-700">
                          {payment.method}
                        </span>
                        <span className="text-slate-400 text-xs ml-2">
                          {payment.date}
                        </span>
                      </div>
                      <span
                        className={`font-medium ${
                          payment.amount > 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {payment.amount > 0 ? "+" : ""}
                        {formatCurrency(payment.amount)}
                      </span>
                    </div>
                    {payment.description && (
                      <div className="mt-1 text-xs text-slate-500">
                        {payment.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2 border-t border-blue-200 text-sm font-medium text-blue-800">
                Net Balance: {formatCurrency(contract.netPosition.netBalance)}
              </div>
            </div>
          </div>

          {/* Net Position Summary */}
          <div className="bg-gradient-to-r from-slate-700 to-slate-800 rounded-lg p-4 text-white">
            <h3 className="font-semibold mb-3">Net Position Summary</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-emerald-400">
                  {formatCurrency(contract.netPosition.totalPremium)}
                </div>
                <div className="text-xs text-slate-400">Total Premium</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-400">
                  {formatCurrency(contract.netPosition.totalClaimsPaid)}
                </div>
                <div className="text-xs text-slate-400">Claims Paid</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">
                  {formatCurrency(contract.netPosition.netBalance)}
                </div>
                <div className="text-xs text-slate-400">Net Balance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}