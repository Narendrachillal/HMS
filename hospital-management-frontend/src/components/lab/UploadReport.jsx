import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { labAPI } from '../../services/lab';
import { patientsAPI } from '../../services/patients';
import LoadingSpinner from '../common/LoadingSpinner';
import { Upload, FileText, Search } from 'lucide-react';
import { toast } from 'react-toastify';

const UploadReport = () => {
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [testResults, setTestResults] = useState([{ parameter: '', value: '', normalRange: '' }]);

  const testTypes = [
    'Blood Test',
    'Urine Analysis',
    'X-Ray',
    'MRI Scan',
    'CT Scan',
    'Ultrasound',
    'ECG',
    'EEG',
    'Biopsy',
    'Culture Test',
    'Other'
  ];

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await patientsAPI.getAll({ limit: 100 });
      setPatients(response.data.patients);
    } catch (error) {
      toast.error('Failed to fetch patients');
    }
  };

  const addTestResult = () => {
    setTestResults([...testResults, { parameter: '', value: '', normalRange: '' }]);
  };

  const removeTestResult = (index) => {
    if (testResults.length > 1) {
      const newItems = testResults.filter((_, i) => i !== index);
      setTestResults(newItems);
    }
  };

  const updateTestResult = (index, field, value) => {
    const newItems = [...testResults];
    newItems[index][field] = value;
    setTestResults(newItems);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('File size must be less than 5MB');
        return;
      }
      if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
        toast.error('Only image and PDF files are allowed');
        return;
      }
      setSelectedFile(file);
    }
  };

  const onSubmit = async (data) => {
    if (!selectedFile) {
      toast.error('Please select a file to upload');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('labReport', selectedFile);
      formData.append('patient', data.patient);
      formData.append('testName', data.testName);
      formData.append('testType', data.testType);
      formData.append('findings', data.findings);
      formData.append('recommendations', data.recommendations);
      
      // Convert test results to object
      const results = {};
      const normalRanges = {};
      testResults.forEach(result => {
        if (result.parameter && result.value) {
          results[result.parameter] = result.value;
          normalRanges[result.parameter] = result.normalRange || '';
        }
      });
      
      formData.append('results', JSON.stringify(results));
      formData.append('normalRange', JSON.stringify(normalRanges));

      await labAPI.uploadReport(formData);
      toast.success('Lab report uploaded successfully!');
      reset();
      setSelectedFile(null);
      setTestResults([{ parameter: '', value: '', normalRange: '' }]);
    } catch (error) {
      toast.error('Failed to upload lab report');
    } finally {
      setUploading(false);
    }
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Upload Lab Report</h3>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Patient Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Patient</label>
            <div className="mt-1 relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patient by name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              {searchTerm && filteredPatients.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                  {filteredPatients.map(patient => (
                    <div
                      key={patient._id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setValue('patient', patient._id);
                        setSearchTerm(patient.name);
                      }}
                    >
                      <div className="font-medium">{patient.name}</div>
                      <div className="text-sm text-gray-500">ID: {patient.patientId}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <input
              type="hidden"
              {...register('patient', { required: 'Patient is required' })}
            />
            {errors.patient && <p className="mt-1 text-sm text-red-600">{errors.patient.message}</p>}
          </div>

          {/* Test Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Test Type</label>
            <select
              {...register('testType', { required: 'Test type is required' })}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Select Test Type</option>
              {testTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.testType && <p className="mt-1 text-sm text-red-600">{errors.testType.message}</p>}
          </div>

          {/* Test Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Test Name</label>
            <input
              type="text"
              {...register('testName', { required: 'Test name is required' })}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              placeholder="Enter test name"
            />
            {errors.testName && <p className="mt-1 text-sm text-red-600">{errors.testName.message}</p>}
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Report File</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                  >
                    <span>Upload a file</span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      onChange={handleFileChange}
                      accept=".pdf,.jpg,.jpeg,.png,.gif"
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  PDF, PNG, JPG, GIF up to 5MB
                </p>
                {selectedFile && (
                  <p className="text-sm text-green-600">
                    Selected: {selectedFile.name}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Test Results */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Test Results</h4>
          <div className="space-y-4">
            {testResults.map((result, index) => (
              <div key={index} className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-4">
                  <label className="block text-sm font-medium text-gray-700">Parameter</label>
                  <input
                    type="text"
                    value={result.parameter}
                    onChange={(e) => updateTestResult(index, 'parameter', e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Parameter name"
                  />
                </div>
                <div className="col-span-3">
                  <label className="block text-sm font-medium text-gray-700">Value</label>
                  <input
                    type="text"
                    value={result.value}
                    onChange={(e) => updateTestResult(index, 'value', e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Test value"
                  />
                </div>
                <div className="col-span-3">
                  <label className="block text-sm font-medium text-gray-700">Normal Range</label>
                  <input
                    type="text"
                    value={result.normalRange}
                    onChange={(e) => updateTestResult(index, 'normalRange', e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Normal range"
                  />
                </div>
                <div className="col-span-2">
                  <button
                    type="button"
                    onClick={() => removeTestResult(index)}
                    className="w-full px-3 py-2 border border-transparent text-sm font-medium rounded-md text-red-600 bg-red-100 hover:bg-red-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addTestResult}
            className="mt-4 inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <FileText className="h-4 w-4 mr-2" />
            Add Test Result
          </button>
        </div>

        {/* Findings */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Findings</label>
          <textarea
            rows={3}
            {...register('findings')}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            placeholder="Enter test findings and observations..."
          />
        </div>

        {/* Recommendations */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Recommendations</label>
          <textarea
            rows={3}
            {...register('recommendations')}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            placeholder="Enter recommendations based on test results..."
          />
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => {
              reset();
              setSelectedFile(null);
              setTestResults([{ parameter: '', value: '', normalRange: '' }]);
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={uploading}
            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {uploading && <LoadingSpinner size="small" className="mr-2" />}
            Upload Report
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadReport;