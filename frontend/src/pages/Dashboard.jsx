import React, { useState } from "react";
import KpiCard from "../components/KpiCard";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  return (
    <div className={dashboardStyles.pageContainer}>
      {/* Welcome Header */}
      <div className={dashboardStyles.headerContainer}>
        <h1 className={dashboardStyles.headerTitle}>Dashboard Overview</h1>
        <p className={dashboardStyles.headerSubtitle}>
          Track your invoicing performance and business insights
        </p>
      </div>

      {/* Loading / error */}
      {loading ? (
        <div className="p-6">Loading invoices…</div>
      ) : error ? (
        <div className="p-6">
          <div className="text-red-600 mb-3">Error: {error}</div>
          <div className="flex gap-2">
            <button
              onClick={fetchInvoices}
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              Retry
            </button>
            {String(error).toLowerCase().includes("unauthorized") && (
              <button
                onClick={() => navigate("/login")}
                className="px-3 py-1 bg-gray-700 text-white rounded"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      ) : null}

      <div className={dashboardStyles.kpiGrid}>
        {/* Total Invoices Card */}
        <KpiCard title="Total Todos" value={100} iconType="document" />
        <KpiCard title="Completed Todos" value={88} iconType="revenue" />
        <KpiCard title="Achieved Todos" value={10} iconType="clock" />
      </div>

      {/* Recent Invoices Table */}
      <div className={dashboardStyles.contentColumn}>
        <div className={dashboardStyles.cardContainerOverflow}></div>
        <div className={dashboardStyles.contentColumn}>
          <div className={dashboardStyles.cardContainerOverflow}>
            <div className={dashboardStyles.tableHeader}>
              <div className={dashboardStyles.tableHeaderContent}>
                <div>
                  <h3 className={dashboardStyles.tableTitle}>
                    Recent Invoices
                  </h3>
                  <p className={dashboardStyles.tableSubtitle}>
                    Latest 5 invoices from your account
                  </p>
                </div>
                <button
                  onClick={() => navigate("/app/invoices")}
                  className={dashboardStyles.tableActionButton}
                >
                  View All
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14m-7-7l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className={dashboardStyles.tableContainer}>
              <table className={dashboardStyles.table}>
                <thead>
                  <tr className={dashboardStyles.tableHead}>
                    <th className={dashboardStyles.tableHeaderCell}>
                      Client & ID
                    </th>
                    <th className={dashboardStyles.tableHeaderCell}>Amount</th>
                    <th className={dashboardStyles.tableHeaderCell}>Status</th>
                    <th className={dashboardStyles.tableHeaderCell}>
                      Due Date
                    </th>
                    <th className={dashboardStyles.tableHeaderCellRight}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className={dashboardStyles.tableBody}>
                  {[1, 2, 3, 4, 5].map((inv) => {
                    const clientName = "kkk";
                    const clientInitial = "llll";

                    return (
                      <tr
                        key={inv}
                        className={dashboardStyles.tableRow}
                        // onClick={() => openInvoice(inv)}
                      >
                        <td className={dashboardStyles.tableCell}>
                          <div className="flex items-center gap-3">
                            <div className={dashboardStyles.clientAvatar}>
                              clientInitial
                            </div>
                            <div>
                              <div className={dashboardStyles.clientInfo}>
                                clientName
                              </div>
                              <div className={dashboardStyles.clientSubInfo}>
                                inv.id
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className={dashboardStyles.amountCell}>100 </div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          {/* <StatusBadge
                          status="inv.status"
                          size="default"
                          showIcon={true}
                        /> */}
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className={dashboardStyles.dateCell}>
                            12/12/12
                          </div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className="text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                //   openInvoice(inv);
                              }}
                              className={dashboardStyles.actionButton}
                            >
                              {/* <EyeIcon className="w-4 h-4 group-hover/btn:scale-110 transition-transform" /> */}
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {[1, 2, 3, 4, 5, 6].length === 0 && !loading && (
                    <tr>
                      <td colSpan="5" className={dashboardStyles.emptyState}>
                        <div className={dashboardStyles.emptyStateText}>
                          <FileTextIcon
                            className={dashboardStyles.emptyStateIcon}
                          />
                          <div className={dashboardStyles.emptyStateMessage}>
                            No invoices yet
                          </div>
                          <button
                            onClick={() => navigate("/app/create-invoice")}
                            className={dashboardStyles.emptyStateAction}
                          >
                            Create your first invoice
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      
    </div>
  );
};

export default Dashboard;

const dashboardStyles = {
  pageContainer: "space-y-8",

  // Header
  headerContainer: "text-center lg:text-left",
  headerTitle: "text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight",
  headerSubtitle: "mt-2 text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0",

  // KPI Grid
  kpiGrid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8",

  // Table Styles
  tableHeader: "px-6 py-5 border-b border-gray-200/60",
  tableHeaderContent:
    "flex flex-col sm:flex-row sm:items-center sm:justify-between",
  tableTitle: "text-lg font-semibold text-gray-900",
  tableSubtitle: "text-sm text-gray-600 mt-1",
  tableActionButton:
    "mt-3 sm:mt-0 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200",
};
