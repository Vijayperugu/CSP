import React from 'react'
import '../../style/MyComplaint.css'

const MyComplaints = () => {
    return (
        <>
            <main>
                <div class="complaints-table-card">

                    <table class="complaints-table">
                        <thead class="complaints-table__head">
                            <tr>
                                <th>Complaint ID</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody class="complaints-table__body">
                            {/* <!-- DATA WILL COME FROM BACKEND / REACT --> */}
                            <tr>
                                <td>—</td>
                                <td>—</td>
                                <td>—</td>
                                <td>
                                    <span class="status-badge status-badge--pending">—</span>
                                </td>
                                <td>
                                    <button class="view-btn" disabled>View</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    {/* <!-- EMPTY STATE MESSAGE --> */}
                    <p class="complaints-empty-text">
                        Your submitted complaints will appear here.
                    </p>

                </div>

            </main>
        </>
    )
}

export default MyComplaints
