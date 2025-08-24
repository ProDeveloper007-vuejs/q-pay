import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./styles/History.css";
import "react-toastify/dist/ReactToastify.css";

import SettlementModal from "../components/Modal";

export default function HistoryPage() {


    const itemsPerPage = 10;
    const API_URL = 'http://64.227.189.27/wallet/api/v1/transaction_history';
    const API_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoiMjgyMDUiLCJtb2JpbGUiOiI3MzU4MjIxMzU0IiwiYXBwX2lkIjoiNjAiLCJtaWQiOiIzNDgiLCJ0b2tlbiI6IjZjZjFhMzNhZDJkOGQyNjFkMWYwNDBiMWIwZGViMjc1IiwiZ3JvdXBJZCI6IjIxMDYxIiwiaXNzIjoiMjgyMDUifQ.ADopz72M1Z-eKpFXJd04RZvLxXHyJ8fFaT4HnzxxQCk';



    const location = useLocation();
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0); // API is 0-based
    const [data, setData] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [show, setShow] = useState(false);

    // Determine tab from query param
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab") || "transactions";

    // Fetch data from API
    useEffect(() => {
        if (tab === "settlement") {
            // For demo, keep using static data for settlement
            setData([
                { id: 5, name: "Lisa", date: "04 Sep, 2021", account: "Paytm", amount: "₹3,500", status: "Pending" },
                { id: 6, name: "Lisa", date: "04 Sep, 2021", account: "GPay", amount: "₹7,000", status: "Success" },
                { id: 7, name: "Lisa", date: "05 Sep, 2021", account: "NetBanking", amount: "₹15,000", status: "Failed" },
                { id: 8, name: "Lisa", date: "05 Sep, 2021", account: "PhonePe", amount: "₹4,230", status: "Success" },
            ]);
            setTotalPages(1);
            setError(null);
            setLoading(false);
            return;
        }
        setLoading(true);
        setError(null);
        fetch(`${API_URL}?service_id=111&page=${page}`, {
            headers: {
                Authorization: `Bearer ${API_TOKEN}`,
            },
        })
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch transactions");
                return res.json();
            })
            .then((json) => {
                // Adjust this based on actual API response structure
                setData(json.data || []);
                setTotalPages(json.total_pages || 1);
            })
            .catch((err) => {
                setError(err.message);
                if (tab === "settlement") {
                    toast.error(err.message, { position: "top-right" });
                }
            })
            .finally(() => setLoading(false));
    }, [tab, page]);

    // Filtered data for search
    const filteredData = data.filter(
        (item) =>
            item.name?.toLowerCase().includes(search.toLowerCase()) ||
            item.account?.toLowerCase().includes(search.toLowerCase()) ||
            item.status?.toLowerCase().includes(search.toLowerCase())
    );

    const paginatedData = filteredData.slice(0, itemsPerPage);
    const title = tab === "settlement" ? "Settlement History" : "Transaction History";

    // Tab switcher (optional, for user to switch tabs from inside page)
    // const handleTabChange = (newTab) => {
    //     navigate(`/history?tab=${newTab}`);
    // };

    return (
        <div className="dashboard">
            <div className="settlement-container">
                {/* Header */}
                <div className="header">
                    <h2>{title}</h2>
                    <button className="download-btn">
                        Download statement
                    </button>
                </div>

                {/* Search + Filter */}
                <div className="search-bar">
                    <div className="search-box">
                        <i className="bi bi-search search-icon"></i>
                        <input
                            type="text"
                            placeholder="Search"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(0);
                            }}
                        />
                    </div>
                    <button className="filter-btn">
                        <i className="bi bi-sliders"></i>
                    </button>
                </div>

                {/* Info Banner */}
                <div className="info-banner">
                    <div className="info-text">
                        <i className="bi bi-clock-history me-2"></i>
                        Today’s total collection will be auto-settled by{" "}
                        <b>08:00AM, 23rd Oct’22</b> Tomorrow.
                    </div>
                    <button className="settle-btn" onClick={() => setShow(true)}>
                        Settle Now!
                    </button>
                    <SettlementModal show={show} handleClose={() => setShow(false)} />
                </div>

                {/* Loading & Error States */}
                {loading && <div className="text-center my-4">Loading...</div>}
                {/* Show toast for settlement tab errors, inline error for others */}
                {error && tab !== "settlement" && <div className="text-danger my-4">{error}</div>}
                <ToastContainer />

                {/* Table */}
                {!loading && !error && (
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Date & Time</th>
                                    <th>Account</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedData.length === 0 ? (
                                    <tr><td colSpan="6" className="text-center">No data found</td></tr>
                                ) : paginatedData.map((item) => (
                                    <tr key={item.id || item._id}>
                                        <td>{item.name || item.beneficiary_name || '-'}</td>
                                        <td>{item.date || item.created_at || '-'}</td>
                                        <td>
                                            From {item.account || item.account_number || '-'}
                                        </td>
                                        <td>{item.amount || item.amount_paid || '-'}</td>
                                        <td>
                                            <span className={`status ${String(item.status).toLowerCase()}`}>
                                                {item.status || '-'}
                                            </span>
                                        </td>
                                        <td className="view-btn">View</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && !error && totalPages > 1 && (
                    <div className="pagination">
                        <button
                            disabled={page === 0}
                            onClick={() => setPage((p) => Math.max(p - 1, 0))}
                        >
                            <i className="bi bi-chevron-left"></i>
                        </button>

                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                className={page === i ? "active" : ""}
                                onClick={() => setPage(i)}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            disabled={page === totalPages - 1}
                            onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
                        >
                            <i className="bi bi-chevron-right"></i>
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}
