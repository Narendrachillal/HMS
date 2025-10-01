import React, { useState, useEffect } from "react";
import { doctorsAPI } from "../../services/doctors";
import SearchBar from "../common/SearchBar";
import Pagination from "../common/Pagination";
import LoadingSpinner from "../common/LoadingSpinner";
import {
  Eye,
  Download,
  FileText,
  CheckCircle,
  Clock,
  User,
} from "lucide-react";
import { formatDate } from "../../utils/helpers";
import { toast } from "react-toastify";

const LabReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedReport, setSelectedReport] = useState(null);

  const fetchReports = async (page = 1, search = "") => {
    setLoading(true);
    try {
      // Since we don't have a specific endpoint for doctor's lab reports,
      // we'll simulate the data for now
      setTimeout(() => {
        const sampleReports = [
          {
            _id: "1",
            reportId: "LAB001",
            testName: "Complete Blood Count",
            testType: "Blood Test",
            patient: {
              name: "John Doe",
              patientId: "PAT001",
            },
            testDate: new Date("2024-01-15"),
            status: "completed",
            findings: "Normal blood count levels observed.",
            recommendations: "No further action required.",
            fileUrl: "#",
          },
          {
            _id: "2",
            reportId: "LAB002",
            testName: "Urine Analysis",
            testType: "Urine Test",
            patient: {
              name: "Jane Smith",
              patientId: "PAT002",
            },
            testDate: new Date("2024-01-14"),
            status: "completed",
            findings: "Mild dehydration detected.",
            recommendations: "Increase fluid intake.",
            fileUrl: "#",
          },
          {
            _id: "3",
            reportId: "LAB003",
            testName: "X-Ray Chest",
            testType: "X-Ray",
            patient: {
              name: "Mike Johnson",
              patientId: "PAT003",
            },
            testDate: new Date("2024-01-13"),
            status: "pending",
            findings: "",
            recommendations: "",
            fileUrl: "#",
          },
        ];

        const filteredReports = sampleReports.filter(
          (report) =>
            report.patient.name.toLowerCase().includes(search.toLowerCase()) ||
            report.testName.toLowerCase().includes(search.toLowerCase()) ||
            report.reportId.toLowerCase().includes(search.toLowerCase())
        );

        setReports(filteredReports);
        setTotalPages(1);
        setCurrentPage(1);
        setLoading(false);
      }, 1000);
    } catch (error) {
      toast.error("Failed to fetch lab reports");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      fetchReports(1, searchTerm);
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm]);

  const handlePageChange = (page) => {
    fetchReports(page, searchTerm);
  };

  const handleDownload = async (report) => {
    try {
      // Simulate download
      toast.info(`Downloading ${report.testName} report...`);
      // In real implementation, you would download the file from report.fileUrl
    } catch (error) {
      toast.error("Failed to download report");
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock },
      completed: { color: "bg-green-100 text-green-800", icon: CheckCircle },
      cancelled: { color: "bg-red-100 text-red-800", icon: FileText },
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}
      >
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-medium text-gray-900">
            Patient Lab Reports
          </h3>
          <div className="mt-2 sm:mt-0 sm:w-64">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search reports..."
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        {loading ? (
          <div className="flex justify-center items-center p-8">
            <LoadingSpinner size="large" />
          </div>
        ) : (
          <>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Report
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Test Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reports.map((report) => (
                  <tr key={report._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {report.testName}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {report.reportId}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">
                            {report.patient.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            ID: {report.patient.patientId}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {report.testType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(report.testDate)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(report.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedReport(report)}
                          className="text-blue-600 hover:text-blue-900"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDownload(report)}
                          className="text-green-600 hover:text-green-900"
                          title="Download Report"
                          disabled={report.status !== "completed"}
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {reports.length === 0 && (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No lab reports found</p>
                {searchTerm && (
                  <p className="text-gray-400 text-sm mt-1">
                    Try adjusting your search terms
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-lg font-medium text-gray-900">
                Lab Report Details
              </h3>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Report ID
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {selectedReport.reportId}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Test Name
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {selectedReport.testName}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Patient
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {selectedReport.patient.name}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Patient ID
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {selectedReport.patient.patientId}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Test Type
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {selectedReport.testType}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Test Date
                  </label>
                  <p className="mt-1 text-sm text-gray-900">
                    {formatDate(selectedReport.testDate)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <div className="mt-1">
                    {getStatusBadge(selectedReport.status)}
                  </div>
                </div>
              </div>

              {selectedReport.findings && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Findings
                  </label>
                  <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-md">
                    {selectedReport.findings}
                  </p>
                </div>
              )}

              {selectedReport.recommendations && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Recommendations
                  </label>
                  <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-md">
                    {selectedReport.recommendations}
                  </p>
                </div>
              )}

              {selectedReport.fileUrl && selectedReport.fileUrl !== "#" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Report File
                  </label>
                  <a
                    href={selectedReport.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </a>
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  onClick={() => setSelectedReport(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Close
                </button>
                {selectedReport.status === "completed" && (
                  <button
                    onClick={() => handleDownload(selectedReport)}
                    className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700 flex items-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LabReports;
